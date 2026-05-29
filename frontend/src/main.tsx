import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { store } from '@/app/store';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ThemeSync } from '@/components/ThemeSync';
import { ToastHost } from '@/components/ToastHost';
import { router } from '@/routes/AppRouter';
import '@/styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeSync />
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
      <ToastHost />
    </Provider>
  </React.StrictMode>
);
