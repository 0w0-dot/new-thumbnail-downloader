'use client';

import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="matrix-card text-center">
            <h2 className="matrix-card-title text-red-400">⚠️ 오류가 발생했습니다</h2>
            <div className="matrix-card-content">
              <p className="mb-4">페이지를 불러오는 중 문제가 발생했습니다.</p>
              <button
                onClick={() => this.setState({ hasError: false })}
                className="matrix-btn matrix-btn-primary"
              >
                다시 시도
              </button>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}