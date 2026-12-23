const CSV_COLUMNS = [
  { key: 'date', header: 'Date' },
  { key: 'weight', header: 'Weight (kg)' },
  { key: 'steps', header: 'Steps' },
  { key: 'sleep', header: 'Sleep (h)' },
  { key: 'water', header: 'Water (L)' },
  { key: 'heartRate', header: 'Resting heart rate (bpm)' },
  { key: 'systolic', header: 'Systolic (mmHg)' },
  { key: 'diastolic', header: 'Diastolic (mmHg)' },
  { key: 'mood', header: 'Mood (1-5)' },
  { key: 'notes', header: 'Notes' },
];

const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function escapeCsvValue(value) {
  if (value === null || value === undefined) return '';
  let text = String(value);
  // Stops spreadsheet apps from evaluating free text such as "=SUM(...)" as a formula.
  if (typeof value === 'string' && FORMULA_PREFIX.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function entriesToCsv(entries) {
  const header = CSV_COLUMNS.map((column) => column.header).join(',');
  const rows = entries.map((entry) =>
    CSV_COLUMNS.map((column) => escapeCsvValue(entry[column.key])).join(','),
  );
  return [header, ...rows].join('\r\n');
}
