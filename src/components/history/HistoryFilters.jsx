import { LuFilterX } from 'react-icons/lu';
import { formatCount } from '../../utils/format';
import FormField from '../ui/FormField';

export default function HistoryFilters({ from, to, onChange, shownCount, totalCount }) {
  const isFiltered = Boolean(from || to);

  return (
    <div className="history-toolbar">
      <div className="history-filters">
        <FormField
          label="From"
          type="date"
          value={from}
          max={to || undefined}
          onChange={(event) => onChange({ from: event.target.value, to })}
        />
        <FormField
          label="To"
          type="date"
          value={to}
          min={from || undefined}
          onChange={(event) => onChange({ from, to: event.target.value })}
        />
        {isFiltered && (
          <button
            type="button"
            className="button button-ghost"
            onClick={() => onChange({ from: '', to: '' })}
          >
            <LuFilterX aria-hidden="true" />
            Clear dates
          </button>
        )}
      </div>
      <p className="history-count" aria-live="polite">
        Showing {shownCount} of {formatCount(totalCount, 'entry', 'entries')}
      </p>
    </div>
  );
}
