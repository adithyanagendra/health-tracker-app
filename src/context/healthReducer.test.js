import { describe, expect, it } from 'vitest';
import {
  deleteEntry,
  loadSampleData,
  resetData,
  saveEntry,
  updateGoals,
  updateProfile,
} from './healthActions';
import { healthReducer, hydrateState, initialState } from './healthReducer';

function makeEntry(date, overrides = {}) {
  return {
    date,
    weight: null,
    steps: null,
    sleep: null,
    water: null,
    heartRate: null,
    systolic: null,
    diastolic: null,
    mood: null,
    notes: '',
    ...overrides,
  };
}

const stateWithEntries = {
  ...initialState,
  entries: [makeEntry('2026-03-01', { steps: 8000 }), makeEntry('2026-03-03', { steps: 6000 })],
};

describe('healthReducer', () => {
  it('adds a new entry in date order', () => {
    const entry = makeEntry('2026-03-02', { steps: 7000 });
    const state = healthReducer(stateWithEntries, saveEntry(entry));

    expect(state.entries.map((item) => item.date)).toEqual([
      '2026-03-01',
      '2026-03-02',
      '2026-03-03',
    ]);
  });

  it('replaces the entry when the date already exists', () => {
    const entry = makeEntry('2026-03-03', { steps: 11000 });
    const state = healthReducer(stateWithEntries, saveEntry(entry));

    expect(state.entries).toHaveLength(2);
    expect(state.entries[1]).toEqual(entry);
  });

  it('does not mutate the previous state', () => {
    const before = structuredClone(stateWithEntries);
    healthReducer(stateWithEntries, saveEntry(makeEntry('2026-03-02')));
    expect(stateWithEntries).toEqual(before);
  });

  it('deletes an entry by date', () => {
    const state = healthReducer(stateWithEntries, deleteEntry('2026-03-01'));
    expect(state.entries.map((entry) => entry.date)).toEqual(['2026-03-03']);
  });

  it('merges profile and goal updates', () => {
    let state = healthReducer(initialState, updateProfile({ name: 'Sam', height: 172 }));
    state = healthReducer(state, updateGoals({ steps: 12000 }));

    expect(state.profile).toEqual({ ...initialState.profile, name: 'Sam', height: 172 });
    expect(state.goals).toEqual({ ...initialState.goals, steps: 12000 });
  });

  it('loads sample data and fills in missing height and target weight', () => {
    const sample = {
      entries: [makeEntry('2026-03-05'), makeEntry('2026-03-04')],
      height: 172,
      targetWeight: 72,
    };
    const state = healthReducer(stateWithEntries, loadSampleData(sample));

    expect(state.entries.map((entry) => entry.date)).toEqual(['2026-03-04', '2026-03-05']);
    expect(state.profile.height).toBe(172);
    expect(state.goals.targetWeight).toBe(72);
  });

  it('keeps an existing height and target weight when loading sample data', () => {
    const current = {
      ...initialState,
      profile: { ...initialState.profile, height: 160 },
      goals: { ...initialState.goals, targetWeight: 58 },
    };
    const sample = { entries: [], height: 172, targetWeight: 72 };
    const state = healthReducer(current, loadSampleData(sample));

    expect(state.profile.height).toBe(160);
    expect(state.goals.targetWeight).toBe(58);
  });

  it('resets everything to the initial state', () => {
    expect(healthReducer(stateWithEntries, resetData())).toEqual(initialState);
  });

  it('throws on unknown actions', () => {
    expect(() => healthReducer(initialState, { type: 'unknown' })).toThrow('Unknown action');
  });
});

describe('hydrateState', () => {
  it('falls back to the initial state when nothing is stored', () => {
    expect(hydrateState(null)).toBe(initialState);
    expect(hydrateState('corrupted')).toBe(initialState);
  });

  it('fills in defaults for missing fields', () => {
    const state = hydrateState({ profile: { name: 'Sam' } });

    expect(state.entries).toEqual([]);
    expect(state.profile).toEqual({ ...initialState.profile, name: 'Sam' });
    expect(state.goals).toEqual(initialState.goals);
  });

  it('drops malformed entries and sorts the rest', () => {
    const state = hydrateState({
      entries: [makeEntry('2026-03-02'), { steps: 100 }, null, makeEntry('2026-03-01')],
    });

    expect(state.entries.map((entry) => entry.date)).toEqual(['2026-03-01', '2026-03-02']);
  });
});
