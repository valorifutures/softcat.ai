// A successful historical run is evidence of that run, not a live heartbeat.
export function timestamp(value) {
  if (typeof value !== 'string' || !value.trim()) return NaN;
  return Date.parse(value);
}

export function newestRun(runs, predicate = () => true) {
  return runs.filter((run) => Number.isFinite(timestamp(run.timestamp)) && predicate(run))
    .reduce((latest, run) => !latest || timestamp(run.timestamp) > timestamp(latest.timestamp) ? run : latest, null);
}

export function firstRunAfter(runs, after, predicate = () => true) {
  const boundary = timestamp(after);
  if (!Number.isFinite(boundary)) return null;
  return runs.filter((run) => Number.isFinite(timestamp(run.timestamp)) && timestamp(run.timestamp) > boundary && predicate(run))
    .reduce((first, run) => !first || timestamp(run.timestamp) < timestamp(first.timestamp) ? run : first, null);
}

export function formatRecordedTime(value) {
  const time = timestamp(value);
  if (!Number.isFinite(time)) return 'Date unavailable';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC',
  }).format(time) + ' UTC';
}

export function relativeAge(value, now = Date.now()) {
  const time = timestamp(value);
  if (!Number.isFinite(time)) return 'Date unavailable';
  const age = now - time;
  if (age < -60_000) return 'Future timestamp';
  if (age < 60_000) return 'less than a minute ago';
  if (age < 3_600_000) return `${Math.floor(age / 60_000)}m ago`;
  if (age < 86_400_000) return `${Math.floor(age / 3_600_000)}h ago`;
  return `${Math.floor(age / 86_400_000)}d ago`;
}

export function overdueHours(cron = '') {
  const fields = cron.trim().split(/\s+/);
  return fields.length === 5 && fields[4] !== '*' ? 240 : 36;
}

export function recordState(run, thresholdHours = 36, now = Date.now()) {
  const time = timestamp(run?.timestamp);
  if (!Number.isFinite(time)) return { label: 'No dated record', tone: 'muted' };
  if (time > now + 60_000) return { label: 'Check timestamp', tone: 'amber' };
  if (run.status === 'error') return { label: 'Last run failed', tone: 'red' };
  if (now - time > thresholdHours * 3_600_000) return { label: 'No recent run recorded', tone: 'amber' };
  if (run.status === 'partial') return {
    label: runStatusLabel(run) === 'published with review holds' ? 'Published with review holds' : 'Last run partial',
    tone: 'amber',
  };
  if (run.status === 'success') return { label: 'Last run succeeded', tone: 'green' };
  return { label: 'Result unavailable', tone: 'muted' };
}

export function runStatusLabel(run) {
  if (run?.status === 'partial' && Number.isSafeInteger(run.items_published) && run.items_published > 0 &&
    Number.isSafeInteger(run.items_rejected) && run.items_rejected > 0) return 'published with review holds';
  if (run?.status === 'success') return 'succeeded';
  if (run?.status === 'error') return 'failed';
  if (run?.status === 'partial') return 'partial';
  return 'status unavailable';
}

export function runRecordFromDataset(dataset = {}) {
  const optionalCount = (value) => typeof value === 'string' && /^(0|[1-9]\d*)$/.test(value)
    ? Number(value) : undefined;
  return {
    timestamp: dataset.timestamp,
    status: dataset.status,
    items_published: optionalCount(dataset.itemsPublished),
    items_rejected: optionalCount(dataset.itemsRejected),
  };
}

export function priceRunDetail(run) {
  if (run?.bot !== 'model_bot' || run?.job !== 'prices' || run.status !== 'partial') return '';
  if (!Number.isSafeInteger(run.items_published) || run.items_published < 1) return '';
  if (!Number.isSafeInteger(run.items_rejected) || run.items_rejected < 1) return '';
  const published = run.items_published === 1 ? 'Snapshot published' : `${run.items_published} snapshots published`;
  const held = run.items_rejected === 1 ? '1 check held for review' : `${run.items_rejected} checks held for review`;
  return `${published} · ${held}`;
}

export function heldPriceChecks(snapshot) {
  if (!Array.isArray(snapshot?.checks)) return [];
  return snapshot.checks.flatMap((check) => {
    if (check?.status !== 'review-needed' || typeof check.id !== 'string' || !check.id.trim()) return [];
    if (!['inputPrice', 'outputPrice'].every((field) =>
      Number.isFinite(check.previous?.[field]) && Number.isFinite(check.quoted?.[field]) &&
      Number.isFinite(check.applied?.[field]))) return [];
    const heldFields = ['inputPrice', 'outputPrice'].filter((field) =>
      check.applied[field] !== check.quoted[field]);
    return heldFields.length ? [{ ...check, heldFields }] : [];
  });
}

export function appliedPriceChanges(snapshot) {
  if (!Array.isArray(snapshot?.checks)) return [];
  return snapshot.checks.filter((check) => check?.status === 'verified' &&
    typeof check.id === 'string' && check.id.trim() &&
    ['inputPrice', 'outputPrice'].every((field) =>
      Number.isFinite(check.previous?.[field]) && Number.isFinite(check.applied?.[field])) &&
    ['inputPrice', 'outputPrice'].some((field) => check.previous[field] !== check.applied[field]));
}

export function newlyPricedModels(snapshot) {
  if (!Array.isArray(snapshot?.checks)) return [];
  return snapshot.checks.filter((check) => check?.status === 'verified' &&
    typeof check.id === 'string' && check.id.trim() &&
    ['inputPrice', 'outputPrice'].every((field) =>
      check.previous?.[field] === null && Number.isFinite(check.applied?.[field])));
}

export function runsInWindow(runs, end, days = 7) {
  const start = end - days * 86_400_000;
  return runs.filter((run) => {
    const time = timestamp(run.timestamp);
    return time >= start && time <= end;
  });
}

export function publishedRunCount(runs) {
  return runs.filter((run) => Number.isSafeInteger(run.items_published) && run.items_published > 0).length;
}

export function latestPriceRun(runs) {
  return newestRun(runs, (run) => run.bot === 'model_bot' && run.status === 'success' &&
    (run.job === 'prices' || (!run.job && run.output_files?.includes('src/data/models.json'))));
}
