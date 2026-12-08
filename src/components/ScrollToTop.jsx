import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from './Button';

/**
 * Conditional floating button that scrolls smoothly back to the top.
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 360);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <Button
      variant="primary"
      size="sm"
      className="scroll-top"
      ariaLabel="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp size={16} aria-hidden="true" />
      Top
    </Button>
  );
}
