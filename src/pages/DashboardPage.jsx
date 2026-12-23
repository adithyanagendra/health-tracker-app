import { lazy, Suspense, useState } from 'react';
import { LuChartLine, LuPlus } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import BmiCard from '../components/dashboard/BmiCard';
import ChartsSkeleton from '../components/dashboard/ChartsSkeleton';
import PeriodSummary from '../components/dashboard/PeriodSummary';
import RangeSelector from '../components/dashboard/RangeSelector';
import StreakCard from '../components/dashboard/StreakCard';
import TodaySummary from '../components/dashboard/TodaySummary';
import VitalsCard from '../components/dashboard/VitalsCard';
import WeightCard from '../components/dashboard/WeightCard';
import PageHeader from '../components/layout/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { useHealth } from '../hooks/useHealth';
import { useToast } from '../hooks/useToast';
import { todayKey } from '../utils/dates';
import { findEntry } from '../utils/entries';
import { formatLongDate, getGreeting } from '../utils/format';

const DashboardCharts = lazy(() => import('../components/dashboard/DashboardCharts'));

const DEFAULT_RANGE_DAYS = 30;

export default function DashboardPage() {
  const { entries, profile, goals, loadSampleData } = useHealth();
  const { showToast } = useToast();
  const [range, setRange] = useState(DEFAULT_RANGE_DAYS);

  const today = todayKey();
  const greeting = getGreeting();
  const heading = profile.name ? `${greeting}, ${profile.name}` : greeting;

  function handleLoadSample() {
    loadSampleData();
    showToast('Sample data loaded. Have a look around!');
  }

  if (entries.length === 0) {
    return (
      <>
        <title>Dashboard | Health Tracker</title>
        <PageHeader title={heading} description={formatLongDate(today)} />
        <div className="card">
          <EmptyState
            icon={LuChartLine}
            title="No entries yet"
            description="Log your first day to start seeing trends, or try it out with sample data."
          >
            <Link to="/log" className="button button-primary">
              Log your first entry
            </Link>
            <button type="button" className="button button-secondary" onClick={handleLoadSample}>
              Load sample data
            </button>
          </EmptyState>
        </div>
      </>
    );
  }

  const todayEntry = findEntry(entries, today);

  return (
    <>
      <title>Dashboard | Health Tracker</title>
      <PageHeader
        title={heading}
        description={formatLongDate(today)}
        actions={
          <Link to="/log" className="button button-primary">
            <LuPlus aria-hidden="true" />
            {todayEntry ? 'Update today' : 'Log today'}
          </Link>
        }
      />

      <TodaySummary entry={todayEntry} goals={goals} />

      <section className="section" aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="section-title">
          Overview
        </h2>
        <div className="card-grid card-grid-4">
          <WeightCard entries={entries} targetWeight={goals.targetWeight} />
          <BmiCard entries={entries} height={profile.height} />
          <VitalsCard entries={entries} />
          <StreakCard entries={entries} today={today} />
        </div>
      </section>

      <section className="section" aria-labelledby="trends-heading">
        <div className="section-header">
          <div>
            <h2 id="trends-heading" className="section-title">
              Trends
            </h2>
            <p className="section-description">
              Daily averages compared with the previous {range} days.
            </p>
          </div>
          <RangeSelector value={range} onChange={setRange} />
        </div>
        <PeriodSummary
          entries={entries}
          targetWeight={goals.targetWeight}
          days={range}
          endDate={today}
        />
        <Suspense fallback={<ChartsSkeleton />}>
          <DashboardCharts entries={entries} goals={goals} days={range} endDate={today} />
        </Suspense>
      </section>
    </>
  );
}
