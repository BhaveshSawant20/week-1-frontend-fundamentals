import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { BlogModal } from '../components/BlogModal';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import postsData from '../data/posts.json';
import { profile } from '../data/profile';

/**
 * Interactive React Blog UI (/blog) backed by src/data/posts.json.
 * Includes featured post spotlight, search, category filtering, sorting,
 * post counts, empty state, and accessible article detail modal.
 */
export function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    document.title = `Tech Blog | ${profile.name}`;
    window.scrollTo({ top: 0 });
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(postsData.map((post) => post.category)));
    return ['All', ...unique];
  }, []);

  const featuredPost = useMemo(
    () => postsData.find((post) => post.featured) || postsData[0],
    []
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return postsData
      .filter((post) => {
        const matchesCategory =
          selectedCategory === 'All' || post.category === selectedCategory;

        if (!matchesCategory) return false;
        if (!query) return true;

        return (
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.category.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query))
        );
      })
      .sort((a, b) => {
        const timeA = new Date(a.date).getTime();
        const timeB = new Date(b.date).getTime();
        return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
      });
  }, [searchQuery, selectedCategory, sortOrder]);

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortOrder('newest');
  };

  return (
    <>
      <section className="blog-hero">
        <div className="container">
          <div style={{ marginBottom: '1.25rem' }}>
            <Button to="/" variant="ghost" size="sm">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Portfolio
            </Button>
          </div>

          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <span className="section-eyebrow">Engineering Notes &amp; Articles</span>
            <h1 className="section-title">Developer Blog</h1>
            <p className="section-subtitle">
              Practical writing on web development, React architecture, programming fundamentals,
              applied AI/ML, and learning as a Computer Science &amp; Design Engineering student.
            </p>
          </div>

          {featuredPost && (
            <Card variant="featured" as="article">
              <div className="featured-post">
                <div>
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.9rem' }}>
                    <span className="badge badge--accent">Featured Article</span>
                    <span className="badge badge--cyan">{featuredPost.category}</span>
                  </div>

                  <h2 className="featured-post__title">{featuredPost.title}</h2>
                  <p className="featured-post__excerpt">{featuredPost.excerpt}</p>

                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setActivePost(featuredPost)}
                  >
                    Read Featured Article
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </div>

                <div className="featured-post__meta-box">
                  <div className="blog-card__meta-item" style={{ color: 'var(--text-secondary)' }}>
                    <Calendar size={15} aria-hidden="true" />
                    <span>Published {featuredPost.date}</span>
                  </div>
                  <div className="blog-card__meta-item" style={{ color: 'var(--text-secondary)' }}>
                    <Clock size={15} aria-hidden="true" />
                    <span>{featuredPost.readingTime}</span>
                  </div>
                  <ul className="tag-list" aria-label="Featured post tags">
                    {featuredPost.tags.map((tag) => (
                      <li key={tag} className="tag">
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          {/* Search, Category Filter & Sort Controls */}
          <div className="blog-controls" role="region" aria-label="Filter and sort blog posts">
            <div className="blog-controls__top">
              <div className="blog-search">
                <Search size={17} className="blog-search__icon" aria-hidden="true" />
                <label htmlFor="blog-search-input" className="sr-only">
                  Search blog posts
                </label>
                <input
                  id="blog-search-input"
                  type="search"
                  className="blog-search__input"
                  placeholder="Search articles by title, topic, or tag..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="blog-search__clear"
                    aria-label="Clear search query"
                    onClick={() => setSearchQuery('')}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="blog-sort">
                <SlidersHorizontal size={15} color="var(--text-muted)" aria-hidden="true" />
                <label htmlFor="blog-sort-select" className="blog-sort__label">
                  Sort by:
                </label>
                <select
                  id="blog-sort-select"
                  className="blog-sort__select"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>
            </div>

            <div className="blog-categories" role="group" aria-label="Filter by category">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'primary' : 'outline'}
                  size="sm"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Post Count & Active Filter Summary */}
          <div className="blog-summary-bar" aria-live="polite">
            <p>
              Showing <strong>{filteredPosts.length}</strong> of{' '}
              <strong>{postsData.length}</strong> total posts
              {selectedCategory !== 'All' && (
                <>
                  {' '}
                  in <strong>{selectedCategory}</strong>
                </>
              )}
              {searchQuery.trim() && (
                <>
                  {' '}
                  matching &ldquo;<strong>{searchQuery.trim()}</strong>&rdquo;
                </>
              )}
            </p>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <RotateCcw size={14} aria-hidden="true" />
                Reset Filters
              </Button>
            )}
          </div>

          {/* Blog Grid or Empty State */}
          {filteredPosts.length > 0 ? (
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} onReadMore={setActivePost} />
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <div className="empty-state__icon" aria-hidden="true">
                <SearchX size={24} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                No matching articles found
              </h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: '28rem' }}>
                No blog posts matched your current search or category selection. Try clearing a
                filter to view all {postsData.length} posts.
              </p>
              <Button variant="primary" size="md" onClick={resetFilters}>
                <RotateCcw size={15} aria-hidden="true" />
                Show All Posts
              </Button>
            </div>
          )}
        </div>
      </section>

      <BlogModal post={activePost} onClose={() => setActivePost(null)} />
    </>
  );
}
