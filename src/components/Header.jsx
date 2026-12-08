import { useEffect, useState } from 'react';
import { Navbar } from './Navbar';

/**
 * Reusable site Header wrapping a skip-to-content link and responsive Navbar.
 */
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <Navbar isScrolled={isScrolled} />
      </header>
    </>
  );
}
