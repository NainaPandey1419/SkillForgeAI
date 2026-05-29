import { baseApi } from './baseApi';
import type { AIHistory, InterviewSet, JobApplication, Resume, ResumeAnalysis, RoadmapResult } from '@/types';

export const appApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    dashboard: builder.query<{ stats: Record<string, number>; pipeline: { status: string; count: number }[]; weeklyActivity: { day: string; value: number }[] }, void>({
      query: () => '/dashboard',
      providesTags: ['Dashboard']
    }),
    resumes: builder.query<Resume[], void>({ query: () => '/resumes', providesTags: ['Resume'] }),
    uploadResume: builder.mutation<Resume, File>({
      query: (file) => {
        const body = new FormData();
        body.append('resume', file);
        return { url: '/resumes/upload', method: 'POST', body };
      },
      invalidatesTags: ['Resume', 'Dashboard']
    }),
    analyzeResume: builder.mutation<ResumeAnalysis, string>({
      query: (id) => ({ url: `/resumes/${id}/analyze`, method: 'POST' }),
      invalidatesTags: ['Resume', 'Dashboard', 'History']
    }),
    jobs: builder.query<{ items: JobApplication[]; total: number; page: number; pages: number }, { search?: string; status?: string }>({
      query: (params) => ({ url: '/jobs', params }),
      providesTags: ['Job']
    }),
    createJob: builder.mutation<JobApplication, Partial<JobApplication>>({
      query: (body) => ({ url: '/jobs', method: 'POST', body }),
      invalidatesTags: ['Job', 'Dashboard']
    }),
    updateJob: builder.mutation<JobApplication, { id: string; data: Partial<JobApplication> }>({
      query: ({ id, data }) => ({ url: `/jobs/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: ['Job', 'Dashboard']
    }),
    chat: builder.mutation<{ content: string }, { message: string }>({ query: (body) => ({ url: '/ai/chat', method: 'POST', body }) }),
    coverLetter: builder.mutation<{ content: string }, { resumeText: string; role: string; company: string }>({ query: (body) => ({ url: '/ai/cover-letter', method: 'POST', body }) }),
    linkedinSummary: builder.mutation<{ content: string }, { resumeText: string }>({ query: (body) => ({ url: '/ai/linkedin-summary', method: 'POST', body }) }),
    interview: builder.mutation<InterviewSet, { role: string; difficulty: string }>({ query: (body) => ({ url: '/ai/interview', method: 'POST', body }) }),
    skillGap: builder.mutation<RoadmapResult, { resumeSkills: string[]; targetRole: string }>({ query: (body) => ({ url: '/ai/skill-gap', method: 'POST', body }) }),
    roadmap: builder.mutation<RoadmapResult, { currentSkills: string[]; targetRole: string }>({ query: (body) => ({ url: '/ai/roadmap', method: 'POST', body }) }),
    history: builder.query<AIHistory[], void>({ query: () => '/ai/history', providesTags: ['History'] }),
    adminAnalytics: builder.query<Record<string, number>, void>({ query: () => '/admin/analytics' })
  })
});

export const {
  useDashboardQuery,
  useResumesQuery,
  useUploadResumeMutation,
  useAnalyzeResumeMutation,
  useJobsQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useChatMutation,
  useCoverLetterMutation,
  useLinkedinSummaryMutation,
  useInterviewMutation,
  useSkillGapMutation,
  useRoadmapMutation,
  useHistoryQuery,
  useAdminAnalyticsQuery
} = appApi;
