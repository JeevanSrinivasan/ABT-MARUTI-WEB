import React from 'react';

const DAY_OPTIONS = [
  'Mon–Sun',
  'Mon–Sat',
  'Mon–Fri',
  'Tue–Sun',
  'All Days',
];

const TIME_24H_OPTIONS = (() => {
  const list = [];
  for (let h = 0; h < 24; h += 1) {
    const hh = String(h).padStart(2, '0');
    list.push(`${hh}:00`);
    list.push(`${hh}:30`);
  }
  list.push('23:59');
  return list;
})();

function to24HourTime(rawTime) {
  const str = String(rawTime || '').trim();
  const match24 = str.match(/^(\d{1,2}):(\d{2})$/);
  if (match24) {
    const hh = String(Math.min(23, Number(match24[1]))).padStart(2, '0');
    return `${hh}:${match24[2]}`;
  }

  const match12 = str.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    let h = Number(match12[1]);
    const m = match12[2];
    const period = match12[3].toUpperCase();
    if (period === 'PM' && h < 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;
    return `${String(h).padStart(2, '0')}:${m}`;
  }

  return '';
}

function parseWorkingHours(value) {
  const raw = String(value || '')
    .replace(/^\[Placeholder:\s*/i, '')
    .replace(/\]$/, '')
    .trim();

  if (!raw) {
    return { days: '', start: '', end: '' };
  }

  const match = raw.match(
    /^([^,]+),\s*(\d{1,2}:\d{2}(?:\s*[AP]M)?)\s*[–-]\s*(\d{1,2}:\d{2}(?:\s*[AP]M)?)$/i
  );
  if (match) {
    return {
      days: match[1].trim(),
      start: to24HourTime(match[2]),
      end: to24HourTime(match[3]),
    };
  }

  return { days: 'Mon–Sun', start: '09:30', end: '19:30' };
}

export function WorkingHoursField({
  label = 'Working Hours (24h)',
  value,
  onChange,
}) {
  const parsed = parseWorkingHours(value);

  const handlePartChange = (part, nextVal) => {
    const next = {
      days: parsed.days || 'Mon–Sun',
      start: parsed.start || '09:30',
      end: parsed.end || '19:30',
      [part]: nextVal,
    };

    if (!next.days && !next.start && !next.end) {
      onChange('');
      return;
    }

    onChange(`${next.days}, ${next.start} – ${next.end}`);
  };

  return (
    <div className="admin-field">
      <label className="admin-label">{label}</label>
      <div className="admin-hours-row">
        <select
          aria-label="Working days"
          className="admin-select"
          value={parsed.days}
          onChange={(e) => handlePartChange('days', e.target.value)}
        >
          <option value="">Days...</option>
          {DAY_OPTIONS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
          aria-label="Opening time (24h)"
          className="admin-select tabular-nums"
          value={parsed.start}
          onChange={(e) => handlePartChange('start', e.target.value)}
        >
          <option value="">From (24h)</option>
          {TIME_24H_OPTIONS.map((t) => (
            <option key={`start-${t}`} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          aria-label="Closing time (24h)"
          className="admin-select tabular-nums"
          value={parsed.end}
          onChange={(e) => handlePartChange('end', e.target.value)}
        >
          <option value="">To (24h)</option>
          {TIME_24H_OPTIONS.map((t) => (
            <option key={`end-${t}`} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
