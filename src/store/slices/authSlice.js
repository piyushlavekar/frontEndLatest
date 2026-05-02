import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginReq, signupReq, meReq, updateMeReq } from '../../services/authService.js';

export const bootstrap = createAsyncThunk('auth/bootstrap', async (_, { rejectWithValue }) => {
  const token = localStorage.getItem('token');
  if (!token) return { user: null };
  try {
    const { user } = await meReq();
    return { user };
  } catch (err) {
    localStorage.removeItem('token');
    return rejectWithValue(err.response?.data?.message || 'Session expired');
  }
});

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const data = await loginReq(payload);
    localStorage.setItem('token', data.token);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

export const signup = createAsyncThunk('auth/signup', async (payload, { rejectWithValue }) => {
  try {
    const data = await signupReq(payload);
    localStorage.setItem('token', data.token);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Signup failed');
  }
});

export const updateProfile = createAsyncThunk('auth/update', async (payload, { rejectWithValue }) => {
  try {
    return await updateMeReq(payload);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Update failed');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    status: 'loading',
    error: null,
  },
  reducers: {
    logout(state) {
      localStorage.removeItem('token');
      state.user = null;
      state.status = 'idle';
    },
  },
  extraReducers: (b) => {
    b.addCase(bootstrap.pending, (s) => {
      s.status = 'loading';
    })
      .addCase(bootstrap.fulfilled, (s, a) => {
        s.user = a.payload.user;
        s.status = 'idle';
      })
      .addCase(bootstrap.rejected, (s) => {
        s.user = null;
        s.status = 'idle';
      })
      .addCase(login.fulfilled, (s, a) => {
        s.user = a.payload.user;
        s.status = 'idle';
      })
      .addCase(signup.fulfilled, (s, a) => {
        s.user = a.payload.user;
        s.status = 'idle';
      })
      .addCase(updateProfile.fulfilled, (s, a) => {
        s.user = a.payload.user;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
