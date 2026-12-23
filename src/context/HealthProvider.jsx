import { useEffect, useMemo, useReducer } from 'react';
import { createSampleData } from '../utils/sampleData';
import { readStorage, writeStorage } from '../utils/storage';
import * as actions from './healthActions';
import { HealthContext } from './HealthContext';
import { healthReducer, hydrateState } from './healthReducer';

const STORAGE_KEY = 'health-tracker:data';

function loadInitialState() {
  return hydrateState(readStorage(STORAGE_KEY));
}

export default function HealthProvider({ children }) {
  const [state, dispatch] = useReducer(healthReducer, undefined, loadInitialState);

  useEffect(() => {
    writeStorage(STORAGE_KEY, state);
  }, [state]);

  const handlers = useMemo(
    () => ({
      saveEntry: (entry) => dispatch(actions.saveEntry(entry)),
      deleteEntry: (date) => dispatch(actions.deleteEntry(date)),
      updateProfile: (profile) => dispatch(actions.updateProfile(profile)),
      updateGoals: (goals) => dispatch(actions.updateGoals(goals)),
      loadSampleData: () => dispatch(actions.loadSampleData(createSampleData())),
      resetData: () => dispatch(actions.resetData()),
    }),
    [],
  );

  const value = useMemo(() => ({ ...state, ...handlers }), [state, handlers]);

  return <HealthContext value={value}>{children}</HealthContext>;
}
