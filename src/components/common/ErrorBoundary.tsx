import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="pixel-card p-8 text-center max-w-md">
            <div className="text-6xl mb-6 animate-float">⚠️</div>
            <h2 className="font-pixel text-lg text-mc-redstone pixel-text mb-4">
              出错了
            </h2>
            <p className="font-mono text-sm text-gray-400 mb-4">
              {this.state.error?.message || '请稍后重试'}
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={this.handleReset}
                className="pixel-btn bg-mc-grass text-white px-6 py-3 font-pixel text-xs hover:bg-mc-grass-dark"
              >
                重试
              </button>
              <button
                onClick={() => window.location.reload()}
                className="pixel-btn bg-mc-stone-light text-white px-6 py-3 font-pixel text-xs hover:bg-mc-stone"
              >
                刷新页面
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
