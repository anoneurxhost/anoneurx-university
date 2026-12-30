import React from "react";
import { Link } from "react-router-dom";
import { ChalkDrawing } from "@/components/ChalkDrawing";
import SEO from "@/components/SEO";
import Page, { primaryButton, quietLink } from "@/components/site/Page";
import { HOME_PATH, siteHref } from "@/lib/site";

/** Shown when a page crashes. It can't rely on the router or the layout, which may be what failed. */
const ErrorDisplay = ({ error, errorInfo, onRetry }: { error: Error | null; errorInfo: React.ErrorInfo | null; onRetry: () => void }) => (
  <div className="bl-light flex min-h-screen flex-col justify-center gap-8 bg-[#0b0a1d] px-5 text-[#e3e2ea] sm:px-16">
    <h1 className="text-5xl tracking-tight text-white">Something went wrong</h1>
    <p className="max-w-[48ch] text-xl leading-relaxed">This page stopped working. Load it again, or go back to the home page.</p>
    <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
      <button type="button" onClick={onRetry} className={primaryButton}>Load again</button>
      <a href={siteHref(HOME_PATH)} className={quietLink}>Go to the home page</a>
    </div>
    {import.meta.env.DEV && error && (
      <details>
        <summary className="cursor-pointer">Technical details</summary>
        <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap text-sm">{error.toString()}{errorInfo?.componentStack}</pre>
      </details>
    )}
  </div>
);

// ErrorBoundary Wrapper Component (Class Component)
interface EBProps {
  children: React.ReactNode;
}

interface EBState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

export class ErrorBoundary extends React.Component<EBProps, EBState> {
  constructor(props: EBProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): Partial<EBState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({ errorInfo });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorDisplay error={this.state.error} errorInfo={this.state.errorInfo} onRetry={this.handleRetry} />
      );
    }
    return this.props.children;
  }
}

const NotFound = () => (
  <Page className="grid items-center gap-10 pt-14 md:min-h-[60vh] md:grid-cols-2">
    <SEO title="Page not found" description="There is no page at this address." noindex />
    <div className="space-y-6">
      <h1 className="text-5xl tracking-tight sm:text-6xl">No signal from this page</h1>
      <p className="max-w-[48ch] text-xl leading-relaxed">There is nothing at this address. Check it for typing mistakes, or start from one of these pages.</p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <Link to="/courses" className={primaryButton}>See all courses</Link>
        <Link to="/university" className={quietLink}>Go to the home page</Link>
      </div>
    </div>
    <ChalkDrawing name="dish" className="w-full max-w-lg" />
  </Page>
);

export default NotFound;
