import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { getCatalogReq } from '../../services/dsaService.js';
import { flattenCatalog } from '../../utils/questionKey.js';

export const fetchCatalog = createAsyncThunk('dsa/fetch', async (_, { rejectWithValue }) => {
  try {
    return await getCatalogReq();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load catalog');
  }
});

const dsaSlice = createSlice({
  name: 'dsa',
  initialState: { catalog: null, flat: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchCatalog.pending, (s) => {
      s.status = 'loading';
    })
      .addCase(fetchCatalog.fulfilled, (s, a) => {
        s.catalog = a.payload;
        s.flat = flattenCatalog(a.payload);
        s.status = 'succeeded';
      })
      .addCase(fetchCatalog.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.payload;
      });
  },
});

export default dsaSlice.reducer;

export const selectTopics = createSelector(
  (s) => s.dsa.catalog,
  (catalog) => {
    if (!catalog) return [];
    return (catalog.topics || []).map((t) => {
      const topic = t.topic || t;
      const patterns = topic.patterns || [];
      let count = 0;
      for (const p of patterns) {
        const pat = p.pattern || p;
        const q = pat.questions || {};
        count += (q.easy?.length || 0) + (q.medium?.length || 0) + (q.hard?.length || 0);
      }
      return { name: topic.name, patternCount: patterns.length, questionCount: count };
    });
  }
);

export const selectTopicDetail = (topicName) =>
  createSelector(
    (s) => s.dsa.catalog,
    (catalog) => {
      if (!catalog) return null;
      const hit = (catalog.topics || []).find((t) => (t.topic?.name || t.name) === topicName);
      if (!hit) return null;
      const topic = hit.topic || hit;
      return {
        name: topic.name,
        patterns: (topic.patterns || []).map((p) => {
          const pat = p.pattern || p;
          return {
            name: pat.name,
            questions: pat.questions || { easy: [], medium: [], hard: [] },
          };
        }),
      };
    }
  );
