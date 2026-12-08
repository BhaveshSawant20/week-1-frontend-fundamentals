import { ArrowLeft, BookOpen } from 'lucide-react';
import { Button } from '../components/Button';

/**
 * Clean 404 Not Found fallback page.
 */
export function NotFound() {
  return (
    <section className="not-found">
      <div className="container" style={{ maxWidth: '34rem' }}>
        <p className="not-found__code">404</p>
        <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>
          Page not found
        </h1>
        <p className="section-subtitle" style={{ marginBottom: '1.75rem' }}>
          The route you requested does not exist. Return to the portfolio home page or explore the
          technical blog.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          <Button to="/" variant="primary" size="md">
            <ArrowLeft size={16} aria-hidden="true" />
            Go Home
          </Button>
          <Button to="/blog" variant="secondary" size="md">
            <BookOpen size={16} aria-hidden="true" />
            Visit Blog
          </Button>
        </div>
      </div>
    </section>
  );
}
