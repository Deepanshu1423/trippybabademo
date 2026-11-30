'use client';
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <div className="empty-state container"><h1>A small detour.</h1><p>Something interrupted this page. Please try again.</p><button className="btn btn-primary" onClick={reset}>Try again</button></div>; }
