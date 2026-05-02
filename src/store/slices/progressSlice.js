import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import {
  listProgressReq,
  upsertProgressReq,
  statsReq,
  revisionsReq,
} from '../../services/progressService.js';
import { buildKey } from '../../utils/questionKey.js';

export const fetchProgress = createAsyncThunk('progress/fetch', async (_, { rejectWithValue }) => {
  try {
    return await listProgressReq();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load progress');
  }
});

export const fetchStats = createAsyncThunk('progress/stats', async (_, { rejectWithValue }) => {
  try {
    return await statsReq();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load stats');
  }
});

export const fetchRevisions = createAsyncThunk(
  'progress/revisions',
  async (_, { rejectWithValue }) => {
    try {
      return await revisionsReq();
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load revisions');
    }
  }
);

export const updateProgress = createAsyncThunk(
  'progress/update',
  async (payload, { rejectWithValue }) => {
    try {
      return await upsertProgressReq(payload);
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Update failed');
    }
  }
);

const progressSlice = createSlice({
  name: 'progress',
  initialState: {
    byKey: {}, // questionKey -> progress doc
    stats: null,
    dueRevisions: [],
    status: 'idle',
  },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProgress.fulfilled, (s, a) => {
      s.byKey = {};
      for (const p of a.payload.progress || []) s.byKey[p.questionKey] = p;
      s.status = 'succeeded';
    })
      .addCase(fetchStats.fulfilled, (s, a) => {
        s.stats = a.payload;
      })
      .addCase(fetchRevisions.fulfilled, (s, a) => {
        s.dueRevisions = a.payload.due || [];
      })
      .addCase(updateProgress.fulfilled, (s, a) => {
        const doc = a.payload.progress;
        if (doc) s.byKey[doc.questionKey] = doc;
      });
  },
});

export default progressSlice.reducer;

export const selectProgressFor = (q) => (state) => {
  const key = buildKey(q);
  return state.progress.byKey[key] || null;
};

export const selectStarred = createSelector(
  (s) => s.progress.byKey,
  (byKey) => Object.values(byKey).filter((p) => p.starred)
);

export const selectSolvedCount = createSelector(
  (s) => s.progress.byKey,
  (byKey) => Object.values(byKey).filter((p) => p.solved).length
);
