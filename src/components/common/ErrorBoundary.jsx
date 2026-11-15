import React from 'react';
import './ErrorBoundary.css';

/**
 * Global Error Boundary Component
 * Catches render-time errors in the React component tree and shows a graceful fallback.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an unhandled error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-wrapper">
          <div className="error-boundary-card">
            <h2 className="error-boundary-title">
              Unexpected Application Error
            </h2>
            <p className="error-boundary-desc">
              We encountered an unexpected error while loading this view. Please try reloading
              the page. If the issue persists, contact our support team.
            </p>
            <button
              onClick={this.handleReload}
              className="error-boundary-btn"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
