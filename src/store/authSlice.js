import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { authApi } from '@api/auth.js';

export const fetchProfile = createAsyncThunk(
    'auth/fetchProfile',
    async () => {
        const data = await authApi.profile();
        return data.user;
    }
);

export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (credentials, { rejectWithValue }) => {
        try {
            const data = await authApi.login(credentials);
            return data.user;
        } catch (error) {
            return rejectWithValue({
                message: error.message,
                fields: error.fields,
            });
        }
    }
);

export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async (userData, { rejectWithValue }) => {
        try {
            const data = await authApi.register(userData);
            return data.user;
        } catch (error) {
            return rejectWithValue({
                message: error.message,
                fields: error.fields,
            });
        }
    }
);

export const updateProfile = createAsyncThunk(
    'auth/updateProfile',
    async (profileData, { rejectWithValue }) => {
        try {
            const data = await authApi.updateProfile(profileData);
            return data.user;
        } catch (error) {
            return rejectWithValue({
                message: error.message,
                fields: error.fields,
            });
        }
    }
);

export const updateAvatar = createAsyncThunk(
    'auth/updateAvatar',
    async (file, { rejectWithValue }) => {
        try {
            const data = await authApi.uploadAvatar(file);
            return data.user;
        } catch (error) {
            return rejectWithValue({ message: error.message });
        }
    }
);

export const logoutUser = createAsyncThunk(
    'auth/logoutUser',
    async () => {
        await authApi.logout();
    }
);

const initialState = {
    user: null,
    isLoading: true,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProfile.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(fetchProfile.rejected, (state, action) => {
                state.isLoading = false;
                state.user = null;

                if (action.error.message !== 'Unauthorized') {
                    state.error = action.error.message;
                }
            })
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload?.message || 'Login failed';
            })
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload?.message || 'Registration failed';
            })
            .addCase(logoutUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.isLoading = false;
                state.user = null
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message || 'Logout failed';
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.user = action.payload;
            })
            .addCase(updateAvatar.fulfilled, (state, action) => {
                state.user = action.payload;
            })
    },
});

export default authSlice.reducer;
