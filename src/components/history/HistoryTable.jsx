import { LuArrowDown, LuArrowUp, LuChevronsUpDown, LuPencil, LuTrash2 } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import {
  EMPTY_VALUE,
  formatBloodPressure,
  formatDate,
  formatMood,
  formatNumber,
} from '../../utils/format';

const COLUMNS = [
  { key: 'weight', label: 'Weight', unit: 'kg', render: (entry) => formatNumber(entry.weight, 1) },
  { key: 'steps', label: 'Steps', render: (entry) => formatNumber(entry.steps) },
  { key: 'sleep', label: 'Sleep', unit: 'h', render: (entry) => formatNumber(entry.sleep, 1) },
  { key: 'water', label: 'Water', unit: 'L', render: (entry) => formatNumber(entry.water, 1) },
  {
    key: 'heartRate',
    label: 'Resting HR',
    unit: 'bpm',
    render: (entry) => formatNumber(entry.heartRate),
  },
  {
    key: 'systolic',
    label: 'Blood pressure',
    unit: 'mmHg',
    render: (entry) => formatBloodPressure(entry.systolic, entry.diastolic),
  },
  { key: 'mood', label: 'Mood', render: (entry) => formatMood(entry.mood), isText: true },
];

const ARIA_SORT = { asc: 'ascending', desc: 'descending' };

function SortIcon({ active, direction }) {
  if (!active) return <LuChevronsUpDown className="sort-icon" aria-hidden="true" />;
  if (direction === 'asc') return <LuArrowUp className="sort-icon" aria-hidden="true" />;
  return <LuArrowDown className="sort-icon" aria-hidden="true" />;
}

function SortableHeader({ columnKey, label, unit, sort, onSort, isText }) {
  const isActive = sort.key === columnKey;

  return (
    <th
      scope="col"
      className={isText ? undefined : 'numeric'}
      aria-sort={isActive ? ARIA_SORT[sort.direction] : undefined}
    >
      <button type="button" className="sort-button" onClick={() => onSort(columnKey)}>
        {label}
        {unit && <span className="column-unit">({unit})</span>}
        <SortIcon active={isActive} direction={sort.direction} />
      </button>
    </th>
  );
}

function HistoryRow({ entry, onDelete }) {
  const dateLabel = formatDate(entry.date);

  return (
    <tr>
      <th scope="row" className="date-cell">
        {dateLabel}
      </th>
      {COLUMNS.map((column) => (
        <td key={column.key} className={column.isText ? undefined : 'numeric'}>
          {column.render(entry)}
        </td>
      ))}
      <td className="notes-cell" title={entry.notes || undefined}>
        {entry.notes || EMPTY_VALUE}
      </td>
      <td>
        <div className="row-actions">
          <Link
            to={`/log?date=${entry.date}`}
            state={{ from: '/history' }}
            className="icon-button"
            aria-label={`Edit entry for ${dateLabel}`}
          >
            <LuPencil aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="icon-button icon-button-danger"
            aria-label={`Delete entry for ${dateLabel}`}
            onClick={() => onDelete(entry.date)}
          >
            <LuTrash2 aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function HistoryTable({ entries, sort, onSort, onDelete }) {
  return (
    <div className="table-scroll" role="region" aria-label="Logged entries" tabIndex={0}>
      <table className="table">
        <thead>
          <tr>
            <SortableHeader columnKey="date" label="Date" sort={sort} onSort={onSort} isText />
            {COLUMNS.map((column) => (
              <SortableHeader
                key={column.key}
                columnKey={column.key}
                label={column.label}
                unit={column.unit}
                sort={sort}
                onSort={onSort}
                isText={column.isText}
              />
            ))}
            <th scope="col">Notes</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <HistoryRow key={entry.date} entry={entry} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
