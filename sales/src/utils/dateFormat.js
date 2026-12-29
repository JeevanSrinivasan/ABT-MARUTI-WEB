const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/**
 * Converts a display date like "01 Jul 2026" or ISO string to "YYYY-MM-DD"
 * for native <input type="date" /> controls.
 */
export function toIsoDateValue(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;

  const match = raw.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
  if (match) {
    const day = match[1].padStart(2, '0');
    const monthIndex = MONTHS_SHORT.findIndex(
      (m) => m.toLowerCase() === match[2].toLowerCase()
    );
    if (monthIndex >= 0) {
      const month = String(monthIndex + 1).padStart(2, '0');
      return `${match[3]}-${month}-${day}`;
    }
  }

  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    const y = parsed.getFullYear();
    const m = String(parsed.getMonth() + 1).padStart(2, '0');
    const d = String(parsed.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  return '';
}

/**
 * Converts "YYYY-MM-DD" to "DD MMM YYYY" (e.g. "01 Jul 2026").
 */
export function formatDisplayDate(isoValue) {
  const raw = String(isoValue || '').trim();
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return raw;

  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const day = match[3];
  const monthName = MONTHS_SHORT[monthIdx];
  if (!monthName) return raw;

  return `${day} ${monthName} ${year}`;
}
