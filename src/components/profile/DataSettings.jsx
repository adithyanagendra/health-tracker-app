import { LuDatabase, LuRotateCcw } from 'react-icons/lu';
import { formatCount } from '../../utils/format';

export default function DataSettings({ entryCount, onLoadSample, onReset }) {
  return (
    <section className="card" aria-labelledby="data-heading">
      <div className="card-header">
        <h2 id="data-heading" className="card-title">
          Your data
        </h2>
        <p className="card-description">
          Everything is stored in this browser only. You currently have{' '}
          {formatCount(entryCount, 'entry', 'entries')} saved.
        </p>
      </div>
      <div className="button-row">
        <button type="button" className="button button-secondary" onClick={onLoadSample}>
          <LuDatabase aria-hidden="true" />
          Load sample data
        </button>
        <button type="button" className="button button-danger-outline" onClick={onReset}>
          <LuRotateCcw aria-hidden="true" />
          Reset all data
        </button>
      </div>
    </section>
  );
}
