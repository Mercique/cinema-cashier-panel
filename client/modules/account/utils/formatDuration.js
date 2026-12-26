export function formatDuration(minutes) {
  return `${Math.floor(minutes / 60)} ч ${minutes % 60} мин`;
}
