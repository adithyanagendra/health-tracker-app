import { useMemo, useState } from 'react';
import { LuClipboardList, LuDownload, LuSearchX } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import HistoryFilters from '../components/history/HistoryFilters';
import HistoryTable from '../components/history/HistoryTable';
import PageHeader from '../components/layout/PageHeader';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';
import { useHealth } from '../hooks/useHealth';
import { useToast } from '../hooks/useToast';
import { entriesToCsv } from '../utils/csv';
import { todayKey } from '../utils/dates';
import { downloadCsv } from '../utils/download';
import { filterByDateRange, sortEntries } from '../utils/entries';
import { formatCount, formatDate } from '../utils/format';

const DEFAULT_SORT = { key: 'date', direction: 'desc' };

function getNextSort(current, key) {
  if (current.key !== key) return { key, direction: 'desc' };
  return { key, direction: current.direction === 'asc' ? 'desc' : 'asc' };
}

export default function HistoryPage() {
  const { entries, deleteEntry } = useHealth();
  const { showToast } = useToast();
  const [range, setRange] = useState({ from: '', to: '' });
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [pendingDelete, setPendingDelete] = useState(null);

  const visibleEntries = useMemo(
    () => sortEntries(filterByDateRange(entries, range.from, range.to), sort),
    [entries, range, sort],
  );

  function handleExport() {
    downloadCsv(`health-log-${todayKey()}.csv`, entriesToCsv(visibleEntries));
    showToast(`Exported ${formatCount(visibleEntries.length, 'entry', 'entries')} to CSV.`);
  }

  function handleConfirmDelete() {
    deleteEntry(pendingDelete);
    showToast(`Deleted the entry for ${formatDate(pendingDelete)}.`);
    setPendingDelete(null);
  }

  const exportButton = (
    <button
      type="button"
      className="button button-secondary"
      onClick={handleExport}
      disabled={visibleEntries.length === 0}
    >
      <LuDownload aria-hidden="true" />
      Export CSV
    </button>
  );

  return (
    <>
      <title>History | Health Tracker</title>
      <PageHeader
        title="History"
        description="Sort, filter, edit and export everything you have logged."
        actions={entries.length > 0 && exportButton}
      />

      {entries.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={LuClipboardList}
            title="Nothing logged yet"
            description="Once you start logging, your entries will appear here."
          >
            <Link to="/log" className="button button-primary">
              Log an entry
            </Link>
          </EmptyState>
        </div>
      ) : (
        <div className="card history-card">
          <HistoryFilters
            from={range.from}
            to={range.to}
            onChange={setRange}
            shownCount={visibleEntries.length}
            totalCount={entries.length}
          />
          {visibleEntries.length > 0 ? (
            <HistoryTable
              entries={visibleEntries}
              sort={sort}
              onSort={(key) => setSort((current) => getNextSort(current, key))}
              onDelete={setPendingDelete}
            />
          ) : (
            <EmptyState
              icon={LuSearchX}
              title="No entries in this range"
              description="Try widening the dates or clearing the filter."
            />
          )}
        </div>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete this entry?"
        description={
          pendingDelete && `The entry for ${formatDate(pendingDelete)} will be removed permanently.`
        }
        confirmLabel="Delete entry"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  );
}
