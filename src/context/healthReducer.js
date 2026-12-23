import { isValidDateKey } from '../utils/dates';
import { sortByDate } from '../utils/entries';
import { ActionTypes } from './healthActions';

export const initialState = {
  entries: [],
  profile: { name: '', age: null, height: null, gender: '' },
  goals: { steps: 10000, water: 2.5, sleep: 8, targetWeight: null },
};

export function hydrateState(saved) {
  if (!saved || typeof saved !== 'object') return initialState;

  const entries = Array.isArray(saved.entries)
    ? saved.entries.filter((entry) => isValidDateKey(entry?.date))
    : [];

  return {
    entries: sortByDate(entries),
    profile: { ...initialState.profile, ...saved.profile },
    goals: { ...initialState.goals, ...saved.goals },
  };
}

export function healthReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SAVE_ENTRY: {
      const otherEntries = state.entries.filter((entry) => entry.date !== action.entry.date);
      return { ...state, entries: sortByDate([...otherEntries, action.entry]) };
    }
    case ActionTypes.DELETE_ENTRY:
      return { ...state, entries: state.entries.filter((entry) => entry.date !== action.date) };
    case ActionTypes.UPDATE_PROFILE:
      return { ...state, profile: { ...state.profile, ...action.profile } };
    case ActionTypes.UPDATE_GOALS:
      return { ...state, goals: { ...state.goals, ...action.goals } };
    case ActionTypes.LOAD_SAMPLE_DATA: {
      const { entries, height, targetWeight } = action.sample;
      return {
        ...state,
        entries: sortByDate(entries),
        profile: { ...state.profile, height: state.profile.height ?? height },
        goals: { ...state.goals, targetWeight: state.goals.targetWeight ?? targetWeight },
      };
    }
    case ActionTypes.RESET_DATA:
      return initialState;
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
