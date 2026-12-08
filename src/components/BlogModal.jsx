import { useEffect } from 'react';
import { Calendar, Clock, User, X } from 'lucide-react';
import { Button } from './Button';

function formatLongDate(dateStr) {
  const parsed = new Date(`${dateStr}T00:00:00`);
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Accessible Modal dialog rendering the full article view of a selected blog post.
 */
export function BlogModal({ post, onClose }) {
  useEffect(() => {
    if (!post) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="blog-modal-title"
      >
        <div className="modal-dialog__header">
          <div>
            <span className="badge badge--cyan">{post.category}</span>
            <h2 id="blog-modal-title" className="modal-dialog__title">
              {post.title}
            </h2>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            ariaLabel="Close article modal"
          >
            <X size={18} aria-hidden="true" />
          </Button>
        </div>

        <div className="blog-card__meta">
          <span className="blog-card__meta-item">
            <User size={13} aria-hidden="true" />
            {post.author}
          </span>
          <span className="blog-card__meta-item">
            <Calendar size={13} aria-hidden="true" />
            <time dateTime={post.date}>{formatLongDate(post.date)}</time>
          </span>
          <span className="blog-card__meta-item">
            <Clock size={13} aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>

        <div className="modal-dialog__content">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="card__footer">
          <ul className="tag-list" aria-label="Article tags">
            {post.tags.map((tag) => (
              <li key={tag} className="tag">
                #{tag}
              </li>
            ))}
          </ul>

          <Button variant="secondary" size="sm" onClick={onClose}>
            Close Reader
          </Button>
        </div>
      </div>
    </div>
  );
}
