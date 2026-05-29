import { baseApi } from './baseApi';
import type { AuthResponse, User } from '@/types';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<AuthResponse, { name: string; email: string; password: string }>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body })
    }),
    login: builder.mutation<AuthResponse, { email: string; password: string }>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body })
    }),
    me: builder.query<User, void>({ query: () => '/auth/me', providesTags: ['Me'] }),
    profile: builder.query<User, void>({ query: () => '/users/profile', providesTags: ['Me'] }),
    updateProfile: builder.mutation<User, Partial<User>>({
      query: (body) => ({ url: '/users/profile', method: 'PATCH', body }),
      invalidatesTags: ['Me']
    })
  })
});

export const { useLoginMutation, useRegisterMutation, useMeQuery, useProfileQuery, useUpdateProfileMutation } = authApi;
