import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AppLayout } from '@/layouts/AppLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { LandingPage } from '@/pages/public/LandingPage';
import { LoginPage } from '@/pages/public/LoginPage';
import { RegisterPage } from '@/pages/public/RegisterPage';
import { PricingPage } from '@/pages/public/PricingPage';
import { AboutPage } from '@/pages/public/AboutPage';
import { DashboardPage } from '@/pages/app/DashboardPage';
import { ResumeAnalyzerPage } from '@/pages/app/ResumeAnalyzerPage';
import { ChatPage } from '@/pages/app/ChatPage';
import { AiWriterPage } from '@/pages/app/AiWriterPage';
import { InterviewPage } from '@/pages/app/InterviewPage';
import { JobTrackerPage } from '@/pages/app/JobTrackerPage';
import { RoadmapPage } from '@/pages/app/RoadmapPage';
import { HistoryPage } from '@/pages/app/HistoryPage';
import { SettingsPage } from '@/pages/app/SettingsPage';
import { ProfilePage } from '@/pages/app/ProfilePage';
import { AdminAnalyticsPage } from '@/pages/admin/AdminAnalyticsPage';

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/pricing', element: <PricingPage /> },
      { path: '/about', element: <AboutPage /> }
    ]
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/app',
        element: <AppLayout />,
        children: [
          { index: true, element: <Navigate to="/app/dashboard" replace /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'resume-analyzer', element: <ResumeAnalyzerPage /> },
          { path: 'chat', element: <ChatPage /> },
          { path: 'ai-writer', element: <AiWriterPage /> },
          { path: 'interview', element: <InterviewPage /> },
          { path: 'jobs', element: <JobTrackerPage /> },
          { path: 'roadmap', element: <RoadmapPage /> },
          { path: 'history', element: <HistoryPage /> },
          { path: 'settings', element: <SettingsPage /> },
          { path: 'profile', element: <ProfilePage /> }
        ]
      }
    ]
  },
  {
    element: <ProtectedRoute adminOnly />,
    children: [{ path: '/admin/analytics', element: <AppLayout />, children: [{ index: true, element: <AdminAnalyticsPage /> }] }]
  }
]);
