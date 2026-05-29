import { Component, type ErrorInfo, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <div className="bg-midnight-bg p-8 text-center text-sm text-midnight-secondary">Something went sideways. Refresh the page to continue.</div>;
    }
    return this.props.children;
  }
}
