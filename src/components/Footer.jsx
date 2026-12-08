import { ArrowUpRight, BookOpen, Globe } from 'lucide-react';
import { profile } from '../data/profile';
import { Button } from './Button';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Reusable semantic Footer with navigation and social profile links.
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__title">{profile.name}</p>
          <p className="footer__copy">
            {profile.degree} &middot; {profile.college} &middot; &copy; {CURRENT_YEAR}
          </p>
        </div>

        <div className="footer__links" aria-label="Footer links">
          <Button to="/blog" variant="ghost" size="sm">
            <BookOpen size={15} aria-hidden="true" />
            Blog
          </Button>
          <Button href={profile.links.github} external variant="outline" size="sm">
            <GitHubIcon size={15} />
            GitHub
          </Button>
          <Button href={profile.links.linkedin} external variant="outline" size="sm">
            <LinkedInIcon size={15} />
            LinkedIn
          </Button>
          <Button href={profile.links.portfolio} external variant="outline" size="sm">
            <Globe size={15} aria-hidden="true" />
            Portfolio
            <ArrowUpRight size={14} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
