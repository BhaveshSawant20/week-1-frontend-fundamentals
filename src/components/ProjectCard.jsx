import { ExternalLink, FolderGit2 } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import { GitHubIcon } from './SocialIcons';

/**
 * Reusable ProjectCard composing Card and Button to display project details,
 * tech stack, GitHub repository link (or explicit placeholder), and live demo.
 */
export function ProjectCard({ project }) {
  const header = (
    <>
      <div>
        <h3 className="project-card__title">{project.title}</h3>
      </div>
      <span className="badge badge--accent">{project.category}</span>
    </>
  );

  const footer = (
    <div className="project-card__actions">
      {project.githubUrl ? (
        <Button href={project.githubUrl} external variant="secondary" size="sm">
          <GitHubIcon size={15} />
          GitHub
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          disabled
          title={project.githubPlaceholder || 'Repository link placeholder'}
        >
          <FolderGit2 size={15} aria-hidden="true" />
          GitHub (Link Pending)
        </Button>
      )}

      {project.liveUrl && (
        <Button href={project.liveUrl} external variant="primary" size="sm">
          Live Demo
          <ExternalLink size={14} aria-hidden="true" />
        </Button>
      )}
    </div>
  );

  return (
    <Card as="article" variant="interactive" header={header} footer={footer}>
      <p className="project-card__desc">{project.description}</p>
      <ul className="tag-list" aria-label={`${project.title} technologies`}>
        {project.techStack.map((tech) => (
          <li key={tech} className="tag">
            {tech}
          </li>
        ))}
      </ul>
    </Card>
  );
}
