import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

function formatBlogDate(dateStr) {
  const parsed = new Date(`${dateStr}T00:00:00`);
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Reusable BlogCard component displaying post metadata, summary, tags,
 * and an action to open the full post modal.
 */
export function BlogCard({ post, onReadMore }) {
  const header = (
    <>
      <span className="badge badge--cyan">{post.category}</span>
      {post.featured && <span className="badge badge--accent">Featured</span>}
    </>
  );

  const footer = (
    <>
      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
        By {post.author}
      </span>
      <Button variant="ghost" size="sm" onClick={() => onReadMore(post)}>
        Read Article
        <ArrowRight size={14} aria-hidden="true" />
      </Button>
    </>
  );

  return (
    <Card as="article" variant="interactive" header={header} footer={footer}>
      <div className="blog-card__meta">
        <span className="blog-card__meta-item">
          <Calendar size={13} aria-hidden="true" />
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
        </span>
        <span className="blog-card__meta-item">
          <Clock size={13} aria-hidden="true" />
          {post.readingTime}
        </span>
      </div>

      <h3 className="blog-card__title">{post.title}</h3>
      <p className="blog-card__excerpt">{post.excerpt}</p>

      <ul className="tag-list" aria-label="Post tags" style={{ marginTop: 'auto' }}>
        {post.tags.slice(0, 3).map((tag) => (
          <li key={tag} className="tag">
            #{tag}
          </li>
        ))}
      </ul>
    </Card>
  );
}
