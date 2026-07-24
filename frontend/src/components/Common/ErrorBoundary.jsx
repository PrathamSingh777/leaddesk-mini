import React, { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an uncaught rendering error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 px-4 py-20 text-center relative">
          <div className="absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/5 blur-[100px]"></div>

          <div className="max-w-md glass rounded-3xl p-8 border border-slate-900 shadow-2xl space-y-6">
            <div className="inline-flex items-center justify-center rounded-2xl bg-rose-500/10 p-4 border border-rose-500/20 text-rose-400">
              <AlertTriangle className="h-10 w-10 animate-pulse-slow" />
            </div>

            <h2 className="font-heading text-2xl font-extrabold text-white">Application Exception</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              A fatal client-side rendering error occurred. Please try reloading the system application.
            </p>

            {this.state.error && (
              <div className="rounded-xl bg-slate-900/60 border border-slate-850 p-3 text-left overflow-x-auto max-w-full">
                <p className="text-xs font-mono text-rose-400/90 break-all whitespace-pre-wrap">
                  {this.state.error.toString()}
                </p>
              </div>
            )}

            <button
              onClick={this.handleReload}
              className="inline-flex w-full items-center justify-center space-x-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/10 hover:bg-emerald-400 transition-all duration-200 cursor-pointer"
            >
              <RotateCcw className="h-4.5 w-4.5" />
              <span>Reload Application</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
