import { Component } from 'react';

export class CalendarErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Calendar Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-4xl mx-auto p-6 text-white">
          <div className="bg-red-900/20 border border-red-500 text-red-200 p-4 rounded-lg">
            <h2 className="text-xl font-bold mb-2">Calendar Error</h2>
            <p className="mb-4">Something went wrong while loading the calendar.</p>
            <details className="text-sm text-red-300">
              <summary>Error details</summary>
              <pre className="mt-2 p-2 bg-black/30 rounded overflow-auto">
                {this.state.error?.toString()}
              </pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default CalendarErrorBoundary;
