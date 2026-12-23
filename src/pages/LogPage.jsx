import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import LogForm from '../components/log/LogForm';
import { useHealth } from '../hooks/useHealth';
import { useToast } from '../hooks/useToast';
import { isValidDateKey, todayKey } from '../utils/dates';
import { formatDate } from '../utils/format';

export default function LogPage() {
  const { entries, saveEntry } = useHealth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const today = todayKey();
  const requestedDate = searchParams.get('date');
  const isRequestedDateValid = isValidDateKey(requestedDate) && requestedDate <= today;
  const initialDate = isRequestedDateValid ? requestedDate : today;
  const returnPath = location.state?.from ?? '/';

  function handleSubmit(entry) {
    const isUpdate = entries.some((item) => item.date === entry.date);
    saveEntry(entry);
    showToast(`${isUpdate ? 'Updated' : 'Saved'} your entry for ${formatDate(entry.date)}.`);
    navigate(returnPath);
  }

  return (
    <>
      <title>Log entry | Health Tracker</title>
      <PageHeader
        title="Log entry"
        description="Every field is optional, so record whatever you measured for the day."
      />
      <LogForm
        key={initialDate}
        entries={entries}
        initialDate={initialDate}
        onSubmit={handleSubmit}
        onCancel={() => navigate(returnPath)}
      />
    </>
  );
}
