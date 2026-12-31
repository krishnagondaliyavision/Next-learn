import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="card center">
      <h1>404</h1>
      <p className="muted">Page not found.</p>
      <Link href="/">
        <button type="button">Back to Home</button>
      </Link>
    </div>
  );
}
