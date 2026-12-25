import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="container">
      <div className="empty-state not-found-page">
        <span className="notfound-code" aria-hidden="true">
          404
        </span>
        <span className="empty-icon">
          <Compass size={28} />
        </span>
        <h1>This page took a detour.</h1>
        <p>
          We looked everywhere — it is not on our map. Let&apos;s get you back to somewhere
          lovely.
        </p>
        <div className="notfound-actions">
          <Link to="/" className="btn btn-dark">
            Back to home
          </Link>
          <Link to="/packages" className="btn btn-coral">
            Browse holidays <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
