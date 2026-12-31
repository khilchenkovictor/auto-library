import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

const NO_REFRESH = [
    '/auth/login',
    '/auth/register',
    '/auth/refresh',
    '/auth/logout',
];

let refreshPromise = null;

function toError(error) {
    const normalizedError = new Error(
        error.response?.data?.message || error.message || 'Request failed'
    );
    normalizedError.status = error.response?.status;
    normalizedError.fields = error.response?.data?.errors;
    return normalizedError;
}

function refreshSession() {
    if (!refreshPromise) {
        const refresh = () =>
            api.post('/auth/refresh');

        refreshPromise = (
            typeof navigator !== 'undefined' && navigator.locks
                ? navigator.locks.request('auth-refresh', refresh)
                : refresh()
        ).finally(() => {
            refreshPromise = null;
        });
    }

    return refreshPromise;
}

export async function request(url, config = {}, isRetry = false) {
    try {
        const response = await api.request({
            ...config,
            url,
        });

        return response.data;
    } catch (error) {
        const status = error.response?.status;

        if (
            status === 401 &&
            !isRetry &&
            !NO_REFRESH.includes(url)
        ) {
            try { 
                await refreshSession();
            } catch (error) {
                throw toError(error);
            }
            return request(url, config, true);
        }
        throw toError(error);
    }
}

export const authApi = {
    register: (body) =>
        request('/auth/register', {
            method: 'POST',
            data: body,
        }),

    login: (body) =>
        request('/auth/login', {
            method: 'POST',
            data: body,
        }),

    logout: () =>
        request('/auth/logout', {
            method: 'POST',
        }),

    profile: () =>
        request('/auth/profile'),

    updateProfile: (body) =>
        request('/auth/profile', {
            method: 'PATCH',
            data: body,
        }),
    uploadAvatar: (file) => {
        const formData = new FormData();
        formData.append('avatar', file);

        return request('/auth/avatar', {
            method: 'PATCH',
            data: formData,
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    },
};