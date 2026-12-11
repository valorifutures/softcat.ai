const PRICE_FIELDS = ['inputPrice', 'outputPrice'];
const SOURCE = 'https://openrouter.ai/api/v1/models';
const WORKFLOW = /^https:\/\/github\.com\/valorifutures\/softcat\.ai\/actions\/runs\/\d+$/;

const finitePrices = value => PRICE_FIELDS.every(field => Number.isFinite(value?.[field]) && value[field] >= 0);
const nullPrices = value => PRICE_FIELDS.every(field => value?.[field] === null);

export function priceEventErrors(event, now = Date.now()) {
  const errors = [];
  if (!event || typeof event !== 'object' || Array.isArray(event)) return ['Price event must be an object.'];
  if (!['changed', 'newly-available'].includes(event.type)) errors.push('Price event type is invalid.');
  if (typeof event.modelId !== 'string' || !event.modelId.trim()) errors.push('Price event model ID is missing.');
  const checked = Date.parse(event.checkedAt);
  if (!Number.isFinite(checked) || checked > now + 60_000) errors.push('Price event timestamp is invalid or in the future.');
  if (event.source !== SOURCE) errors.push('Price event source is invalid.');
  if (typeof event.workflowUrl !== 'string' || !WORKFLOW.test(event.workflowUrl)) errors.push('Price event workflow receipt is invalid.');
  if (!finitePrices(event.applied)) errors.push('Price event applied prices are incomplete.');
  if (event.type === 'newly-available' && !nullPrices(event.previous)) errors.push('Newly available prices need explicit earlier nulls.');
  if (event.type === 'changed' && (!finitePrices(event.previous) ||
    !PRICE_FIELDS.some(field => event.previous[field] !== event.applied?.[field]))) errors.push('Changed prices need a complete numeric comparison.');
  return errors;
}

export function validatePriceEvents(events, { modelIds = null, now = Date.now() } = {}) {
  if (!Array.isArray(events)) return ['Price events must be an array.'];
  const errors = [], seen = new Set();
  let previousTime = -Infinity;
  events.forEach((event, index) => {
    const at = `Price event ${index + 1}`;
    for (const error of priceEventErrors(event, now)) errors.push(`${at}: ${error}`);
    const key = `${event?.checkedAt}\u0000${event?.modelId}\u0000${event?.type}`;
    if (seen.has(key)) errors.push(`${at}: duplicate event.`);
    seen.add(key);
    const time = Date.parse(event?.checkedAt);
    if (Number.isFinite(time) && time < previousTime) errors.push(`${at}: events are not chronological.`);
    if (Number.isFinite(time)) previousTime = time;
    if (modelIds && !modelIds.has(event?.modelId)) errors.push(`${at}: model is not in the current catalogue.`);
  });
  return errors;
}

export function priceEventHistoryErrors(baseEvents, candidateEvents) {
  if (!Array.isArray(baseEvents)) return ['The base price-event history must be an array.'];
  if (!Array.isArray(candidateEvents)) return ['The candidate price-event history must be an array.'];
  if (candidateEvents.length < baseEvents.length) {
    return [`The candidate removes ${baseEvents.length - candidateEvents.length} recorded price event(s).`];
  }
  for (let index = 0; index < baseEvents.length; index += 1) {
    if (JSON.stringify(candidateEvents[index]) !== JSON.stringify(baseEvents[index])) {
      return [`Recorded price event ${index + 1} was changed or reordered.`];
    }
  }
  return [];
}

export function priceEventsFromChecks(checks, checkedAt, workflowUrl) {
  if (!Array.isArray(checks)) return [];
  const events = checks.flatMap(check => {
    const canPublish = check?.status === 'verified' || check?.status === 'review-needed';
    if (!canPublish || typeof check.id !== 'string' || !check.id.trim() || !finitePrices(check.applied)) return [];
    const type = nullPrices(check.previous) ? 'newly-available'
      : finitePrices(check.previous) && PRICE_FIELDS.some(field => check.previous[field] !== check.applied[field]) ? 'changed' : null;
    if (!type) return [];
    return [{ type, modelId: check.id, checkedAt, source: SOURCE, workflowUrl, previous: check.previous, applied: check.applied }];
  });
  if (events.length && (!Number.isFinite(Date.parse(checkedAt)) || typeof workflowUrl !== 'string' || !WORKFLOW.test(workflowUrl))) {
    throw new Error('A published price change needs a dated GitHub workflow receipt.');
  }
  return events;
}

export function appendPriceEvents(existing, checks, checkedAt, workflowUrl) {
  const errors = validatePriceEvents(existing);
  if (errors.length) throw new Error(`The price event history is invalid: ${errors[0]}`);
  const additions = priceEventsFromChecks(checks, checkedAt, workflowUrl);
  const lastTime = existing.length ? Date.parse(existing.at(-1).checkedAt) : -Infinity;
  if (additions.length && Date.parse(checkedAt) < lastTime) throw new Error('The new price event predates the recorded history.');
  const recorded = new Map(existing.map(event => [`${event.checkedAt}\u0000${event.modelId}\u0000${event.type}`, JSON.stringify(event)]));
  const output = structuredClone(existing);
  for (const event of additions) {
    const key = `${event.checkedAt}\u0000${event.modelId}\u0000${event.type}`;
    if (recorded.has(key)) {
      if (recorded.get(key) !== JSON.stringify(event)) throw new Error('A recorded price event conflicts with the new candidate.');
      continue;
    }
    output.push(event);
  }
  return output;
}

export function recentPriceEvents(events, limit = 6) {
  if (!Number.isSafeInteger(limit) || limit < 0) return [];
  return Array.isArray(events) ? events.filter(event => priceEventErrors(event).length === 0)
    .toSorted((a, b) => Date.parse(b.checkedAt) - Date.parse(a.checkedAt)).slice(0, limit) : [];
}

export function priceEventCurrentStatus(event, model) {
  if (!event || !model || event.modelId !== model.id) return 'Current status unavailable';
  if (model.pricingStatus === 'not-listed') return 'Not listed in the latest catalogue';
  if (model.pricingStatus === 'review-needed') return 'Latest catalogue quote held for review';
  if (model.pricingStatus === 'unverified') return 'Latest catalogue price incomplete';
  if (model.pricingStatus !== 'verified' || !finitePrices(model)) return 'Current status unavailable';
  return PRICE_FIELDS.every(field => model[field] === event.applied?.[field])
    ? 'Matches the latest verified price' : 'Superseded by a later verified price';
}
