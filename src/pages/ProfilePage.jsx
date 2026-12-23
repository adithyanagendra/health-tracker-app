import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import DataSettings from '../components/profile/DataSettings';
import GoalsForm from '../components/profile/GoalsForm';
import ProfileForm from '../components/profile/ProfileForm';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { useHealth } from '../hooks/useHealth';
import { useToast } from '../hooks/useToast';

const CONFIRMATIONS = {
  sample: {
    title: 'Replace your entries with sample data?',
    description:
      'Your current entries will be replaced with generated sample data. This cannot be undone.',
    confirmLabel: 'Load sample data',
    tone: 'primary',
  },
  reset: {
    title: 'Reset all data?',
    description:
      'All entries, personal details and goals will be permanently deleted from this browser.',
    confirmLabel: 'Reset everything',
    tone: 'danger',
  },
};

export default function ProfilePage() {
  const { entries, profile, goals, updateProfile, updateGoals, loadSampleData, resetData } =
    useHealth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [pendingAction, setPendingAction] = useState(null);
  const confirmation = CONFIRMATIONS[pendingAction];

  function handleSaveProfile(values) {
    updateProfile(values);
    showToast('Personal details saved.');
  }

  function handleSaveGoals(values) {
    updateGoals(values);
    showToast('Goals updated.');
  }

  function applySampleData() {
    loadSampleData();
    showToast('Sample data loaded.');
    navigate('/');
  }

  function applyReset() {
    resetData();
    showToast('All data has been reset.', 'info');
    navigate('/');
  }

  function handleConfirm() {
    setPendingAction(null);
    if (pendingAction === 'sample') applySampleData();
    if (pendingAction === 'reset') applyReset();
  }

  return (
    <>
      <title>Profile | Health Tracker</title>
      <PageHeader
        title="Profile and goals"
        description="Personal details and goals personalise your dashboard."
      />

      <div className="profile-grid">
        <ProfileForm profile={profile} onSave={handleSaveProfile} />
        <GoalsForm goals={goals} onSave={handleSaveGoals} />
      </div>

      <DataSettings
        entryCount={entries.length}
        onLoadSample={() => (entries.length > 0 ? setPendingAction('sample') : applySampleData())}
        onReset={() => setPendingAction('reset')}
      />

      <ConfirmDialog
        open={Boolean(confirmation)}
        title={confirmation?.title}
        description={confirmation?.description}
        confirmLabel={confirmation?.confirmLabel}
        tone={confirmation?.tone}
        onConfirm={handleConfirm}
        onCancel={() => setPendingAction(null)}
      />
    </>
  );
}
