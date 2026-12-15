import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#09090A] text-[#F2ECE1] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg border border-[#C8A252]/30 bg-[#121113] p-8 text-center space-y-4">
            <h1 className="font-display text-3xl text-[#F2ECE1]">St Moritz Soho</h1>
            <p className="text-sm text-[#B4AA9B]">
              We encountered an error loading this view. Please refresh or return to the homepage.
            </p>
            <p className="text-xs font-mono text-[#C8A252] break-words">{this.state.message}</p>
            <a
              href="/"
              className="inline-block bg-[#6E1423] text-[#F2ECE1] px-6 py-2.5 text-sm font-medium hover:bg-[#8E1B2E] transition-colors"
            >
              Return Home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
