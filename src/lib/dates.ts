// Post dates are stored as strings like "2024-07-20T23:53:56+05:30". These helpers
// format them in the post's own offset, the way Hugo did, instead of the build
// machine's timezone.

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface Parts { y: number; mo: number; d: number; h: string; mi: string; s: string; offset: string }

function parts(date: string): Parts {
  const m = date.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(Z|[+-]\d{2}:\d{2})$/);
  if (!m) throw new Error(`Unrecognised post date "${date}": use YYYY-MM-DDTHH:MM:SS±HH:MM`);
  const [, y, mo, d, h, mi, s, off] = m;
  return { y: +y, mo: +mo, d: +d, h, mi, s, offset: off === 'Z' ? '+0000' : off.replace(':', '') };
}

/** "July 20, 2024" */
export const formatDate = (date: string) => {
  const p = parts(date);
  return `${MONTHS[p.mo - 1]} ${p.d}, ${p.y}`;
};

/** "2024-07-20 23:53:56 +0530 +0530" (the tooltip Hugo put on dates) */
export const dateTitle = (date: string) => {
  const p = parts(date);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${p.y}-${pad(p.mo)}-${pad(p.d)} ${p.h}:${p.mi}:${p.s} ${p.offset} ${p.offset}`;
};

/** "Sat, 20 Jul 2024 23:53:56 +0530" for RSS */
export const rfc822 = (date: string) => {
  const p = parts(date);
  const day = DAYS[new Date(Date.UTC(p.y, p.mo - 1, p.d)).getUTCDay()];
  return `${day}, ${String(p.d).padStart(2, '0')} ${MONTHS[p.mo - 1].slice(0, 3)} ${p.y} ${p.h}:${p.mi}:${p.s} ${p.offset}`;
};

export const timestamp = (date: string) => new Date(date).getTime();

/** "Nov 28" (month and day, for the year-grouped post list) */
export const shortDate = (date: string) => {
  const p = parts(date);
  return `${MONTHS[p.mo - 1].slice(0, 3)} ${p.d}`;
};

/** 2024 */
export const year = (date: string) => parts(date).y;

/** "2025-06" -> "Jun 2025"; "present" -> "Present" (for CV entries) */
export const monthYear = (value: string) => {
  if (value === 'present') return 'Present';
  const [y, m] = value.split('-').map(Number);
  return `${MONTHS[m - 1].slice(0, 3)} ${y}`;
};
