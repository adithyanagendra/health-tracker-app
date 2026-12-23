export const ActionTypes = {
  SAVE_ENTRY: 'entries/save',
  DELETE_ENTRY: 'entries/delete',
  UPDATE_PROFILE: 'profile/update',
  UPDATE_GOALS: 'goals/update',
  LOAD_SAMPLE_DATA: 'data/loadSample',
  RESET_DATA: 'data/reset',
};

export const saveEntry = (entry) => ({ type: ActionTypes.SAVE_ENTRY, entry });

export const deleteEntry = (date) => ({ type: ActionTypes.DELETE_ENTRY, date });

export const updateProfile = (profile) => ({ type: ActionTypes.UPDATE_PROFILE, profile });

export const updateGoals = (goals) => ({ type: ActionTypes.UPDATE_GOALS, goals });

export const loadSampleData = (sample) => ({ type: ActionTypes.LOAD_SAMPLE_DATA, sample });

export const resetData = () => ({ type: ActionTypes.RESET_DATA });
