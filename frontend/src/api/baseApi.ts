import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '@/app/store';
import { setCredentials, logout } from '@/features/auth/authSlice';
import { isSessionExpired, touchSession } from '@/services/storage';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) headers.set('authorization', `Bearer ${token}`);
    return headers;
  }
});

export const baseQueryWithRefresh: typeof rawBaseQuery = async (args, api, extraOptions) => {
  const authState = (api.getState() as RootState).auth;
  if (authState.accessToken && isSessionExpired()) {
    api.dispatch(logout());
    return { error: { status: 401, data: { message: 'Session timed out' } } } as Awaited<ReturnType<typeof rawBaseQuery>>;
  }
  touchSession();
  let result = await rawBaseQuery(args, api, extraOptions);
  if (result.error?.status === 401) {
    const refreshToken = (api.getState() as RootState).auth.refreshToken;
    if (refreshToken) {
      const refresh = await rawBaseQuery({ url: '/auth/refresh', method: 'POST', body: { refreshToken } }, api, extraOptions);
      if (refresh.data) {
        api.dispatch(setCredentials(refresh.data as never));
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        api.dispatch(logout());
      }
    }
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithRefresh,
  keepUnusedDataFor: 300,
  tagTypes: ['Me', 'Resume', 'Job', 'Dashboard', 'History'],
  endpoints: () => ({})
});
