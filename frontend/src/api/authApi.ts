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
    googleAuth: builder.mutation<AuthResponse, { idToken: string }>({
      query: (body) => ({ url: '/auth/google', method: 'POST', body })
    }),
    requestPasswordOtp: builder.mutation<{ message: string; devOtp?: string }, { email: string }>({
      query: (body) => ({ url: '/auth/password/otp', method: 'POST', body })
    }),
    resetPassword: builder.mutation<{ message: string }, { email: string; otp: string; password: string }>({
      query: (body) => ({ url: '/auth/password/reset', method: 'POST', body })
    }),
    updatePassword: builder.mutation<{ message: string }, { currentPassword: string; newPassword: string }>({
      query: (body) => ({ url: '/auth/password', method: 'PATCH', body })
    }),
    me: builder.query<User, void>({ query: () => '/auth/me', providesTags: ['Me'] }),
    profile: builder.query<User, void>({ query: () => '/users/profile', providesTags: ['Me'] }),
    updateProfile: builder.mutation<User, Partial<User>>({
      query: (body) => ({ url: '/users/profile', method: 'PATCH', body }),
      invalidatesTags: ['Me']
    }),
    uploadAvatar: builder.mutation<User, File>({
      query: (file) => {
        const body = new FormData();
        body.append('avatar', file);
        return { url: '/users/profile/avatar', method: 'POST', body };
      },
      invalidatesTags: ['Me']
    })
  })
});

export const {
  useGoogleAuthMutation,
  useLoginMutation,
  useRegisterMutation,
  useRequestPasswordOtpMutation,
  useResetPasswordMutation,
  useUpdatePasswordMutation,
  useMeQuery,
  useProfileQuery,
  useUpdateProfileMutation,
  useUploadAvatarMutation
} = authApi;
