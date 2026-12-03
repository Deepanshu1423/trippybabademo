'use client';
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <html lang="en"><body style={{ margin: 0, padding: '64px 24px', fontFamily: 'Arial, sans-serif', background: '#f8f8f8', color: '#001830' }}><main style={{ maxWidth: 560, margin: 'auto' }}><h1>We couldn’t load your next adventure.</h1><p>Please try again in a moment.</p><button onClick={reset} style={{ padding: '12px 20px', border: 0, borderRadius: 8, background: '#084078', color: '#fff', font: 'inherit', cursor: 'pointer' }}>Try again</button></main></body></html>;
}
