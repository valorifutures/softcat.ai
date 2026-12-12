export const REVIEW_WARN_DAYS = 90;
export const REVIEW_FAIL_DAYS = 180;

const DAY_MS = 86_400_000;

export function reviewAgeDays(reviewed, asOf = new Date()) {
  if (typeof reviewed !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(reviewed)) return null;

  const reviewedAt = new Date(`${reviewed}T00:00:00Z`);
  const today = new Date(asOf);
  if (!Number.isFinite(reviewedAt.getTime()) || !Number.isFinite(today.getTime())) return null;
  if (reviewedAt.toISOString().slice(0, 10) !== reviewed) return null;

  today.setUTCHours(0, 0, 0, 0);
  const ageDays = Math.floor((today.getTime() - reviewedAt.getTime()) / DAY_MS);
  return ageDays >= 0 ? ageDays : null;
}

export function reviewFreshness(reviewed, asOf = new Date()) {
  const ageDays = reviewAgeDays(reviewed, asOf);
  if (ageDays == null) return { state: 'invalid', ageDays: null };
  if (ageDays > REVIEW_FAIL_DAYS) return { state: 'expired', ageDays };
  if (ageDays > REVIEW_WARN_DAYS) return { state: 'due', ageDays };
  return { state: 'current', ageDays };
}
