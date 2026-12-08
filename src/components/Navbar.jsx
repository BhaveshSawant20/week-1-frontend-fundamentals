import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { Button } from './Button';

const NAV_SECTIONS = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Contact', hash: '#contact' },
];

/**
 * Responsive navigation bar with desktop links, active route indicator,
 * smooth section scrolling, and an accessible mobile menu drawer.
 */
export function Navbar({ isScrolled }) {
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const routeKey = `${location.pathname}${location.hash}`;
  const menuOpen = openRouteKey === routeKey;
  const isBlogPage = location.pathname.startsWith('/blog');

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenRouteKey(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleSectionClick = (event, hash) => {
    event.preventDefault();
    setOpenRouteKey(null);

    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }

    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', hash);
    }
  };

  return (
    <>
      <nav className="navbar container" aria-label="Primary navigation">
        <Link to="/" className="navbar__brand" aria-label={`${profile.name} home`}>
          <span className="navbar__monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <span>
            {profile.name}{' '}
            <span className="navbar__brand-role">/ CS &amp; Design</span>
          </span>
        </Link>

        <ul className="navbar__links">
          <li>
            <Link
              to="/"
              className={`navbar__link ${!isBlogPage && !location.hash ? 'navbar__link--active' : ''}`}
            >
              Home
            </Link>
          </li>
          {NAV_SECTIONS.map((item) => (
            <li key={item.hash}>
              <a
                href={`/${item.hash}`}
                className={`navbar__link ${
                  !isBlogPage && location.hash === item.hash ? 'navbar__link--active' : ''
                }`}
                onClick={(event) => handleSectionClick(event, item.hash)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/blog"
              className={`navbar__link ${isBlogPage ? 'navbar__link--active' : ''}`}
            >
              <BookOpen size={15} aria-hidden="true" />
              Blog
            </Link>
          </li>
        </ul>

        <div className="navbar__actions">
          <Button
            href={profile.links.github}
            external
            variant="secondary"
            size="sm"
            className="btn-desktop-only"
          >
            GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </Button>

          <button
            type="button"
            className={`navbar__toggle ${isScrolled ? 'navbar__toggle--scrolled' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-menu"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <Link
            to="/"
            className={`mobile-menu__link ${!isBlogPage ? 'mobile-menu__link--active' : ''}`}
            onClick={() => setOpenRouteKey(null)}
          >
            Home
          </Link>
          {NAV_SECTIONS.map((item) => (
            <a
              key={item.hash}
              href={`/${item.hash}`}
              className="mobile-menu__link"
              onClick={(event) => handleSectionClick(event, item.hash)}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/blog"
            className={`mobile-menu__link ${isBlogPage ? 'mobile-menu__link--active' : ''}`}
            onClick={() => setOpenRouteKey(null)}
          >
            Blog
            <BookOpen size={16} aria-hidden="true" />
          </Link>
          <div style={{ marginTop: '0.75rem' }}>
            <Button href={profile.links.github} external variant="primary" fullWidth>
              View GitHub Profile
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
