import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Layout,
  Mail,
  Wrench,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Form } from '../components/Form';
import { ProjectCard } from '../components/ProjectCard';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';

const SKILL_ICON_MAP = {
  Layout,
  Code2,
  Database,
  Cpu,
  Wrench,
};

/**
 * Portfolio Home Page covering Hero, About, Education, Skills,
 * Projects, Experience, Blog CTA, and validated Contact Form.
 */
export function Home() {
  const [activeSkillCategory, setActiveSkillCategory] = useState('all');
  const location = useLocation();

  useEffect(() => {
    document.title = `${profile.name} — ${profile.title}`;
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [location.hash]);

  const visibleSkillCategories =
    activeSkillCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeSkillCategory);

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container hero__grid">
          <div>
            <div className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>B.E. CS &amp; Design Engineering &middot; Class of {profile.graduationYear}</span>
            </div>

            <h1 className="hero__title">
              Hi, I&apos;m <span className="hero__title-accent">{profile.name}</span>.
            </h1>

            <p className="hero__subtitle">{profile.title}</p>
            <p className="hero__description">{profile.tagline}</p>

            <div className="hero__cta-group">
              <Button href="#projects" variant="primary" size="lg">
                View Projects
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/blog" variant="secondary" size="lg">
                <BookOpen size={17} aria-hidden="true" />
                Read Tech Blog
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                <Mail size={17} aria-hidden="true" />
                Contact Me
              </Button>
            </div>

            <div className="hero__social" aria-label="Profile links">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
              >
                <GitHubIcon size={16} />
                GitHub
              </a>
              <span aria-hidden="true">&middot;</span>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
              >
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
              <span aria-hidden="true">&middot;</span>
              <a
                href={profile.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
              >
                <Globe size={16} aria-hidden="true" />
                Portfolio
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Developer profile summary">
            <div className="hero-panel__bar">
              <div className="hero-panel__dots" aria-hidden="true">
                <span className="hero-panel__dot hero-panel__dot--red" />
                <span className="hero-panel__dot hero-panel__dot--amber" />
                <span className="hero-panel__dot hero-panel__dot--green" />
              </div>
              <span className="hero-panel__filename">developer.config.js</span>
            </div>
            <pre className="hero-panel__body">
              <code>
                <span className="code-accent">const</span> developer = {'{\n'}
                {'  '}<span className="code-key">name</span>:{' '}
                <span className="code-string">&apos;{profile.name}&apos;</span>,{'\n'}
                {'  '}<span className="code-key">degree</span>:{' '}
                <span className="code-string">&apos;B.E. CS &amp; Design&apos;</span>,{'\n'}
                {'  '}<span className="code-key">graduation</span>:{' '}
                <span className="code-accent">{profile.graduationYear}</span>,{'\n'}
                {'  '}<span className="code-key">interests</span>: [{'\n'}
                {'    '}<span className="code-string">&apos;Frontend Development&apos;</span>,{'\n'}
                {'    '}<span className="code-string">&apos;Full-Stack Web&apos;</span>,{'\n'}
                {'    '}<span className="code-string">&apos;Software Engineering&apos;</span>,{'\n'}
                {'    '}<span className="code-string">&apos;AI / ML&apos;</span>,{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="code-key">coreFrontend</span>: [
                <span className="code-string">&apos;React&apos;</span>,{' '}
                <span className="code-string">&apos;JS ES6+&apos;</span>,{' '}
                <span className="code-string">&apos;CSS3&apos;</span>]{'\n'}
                {'};'}
              </code>
            </pre>
          </aside>
        </div>
      </section>

      {/* About & Education Section */}
      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">About &amp; Education</span>
            <h2 className="section-title">Grounded in engineering fundamentals</h2>
            <p className="section-subtitle">
              Focused on writing clear code, designing responsive user interfaces, and building
              practical software.
            </p>
          </div>

          <div className="about-grid">
            <div className="about__copy">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="about__highlights">
                {profile.highlights.map((item) => (
                  <div key={item.label} className="mini-card">
                    <div className="mini-card__label">{item.label}</div>
                    <div className="mini-card__value">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <Card
              as="article"
              variant="featured"
              header={
                <>
                  <span className="badge badge--cyan">
                    <GraduationCap size={14} aria-hidden="true" />
                    Education
                  </span>
                  <span className="badge">Graduating {profile.graduationYear}</span>
                </>
              }
              footer={
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Undergraduate Engineering Program
                </span>
              }
            >
              <h3 className="education-card__title">{profile.degree}</h3>
              <p className="education-card__institution">{profile.college}</p>
              <div className="education-card__meta">
                <span className="education-card__meta-item">
                  Expected Graduation: {profile.graduationYear}
                </span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Technical Skills</span>
            <h2 className="section-title">Organized technology toolkit</h2>
            <p className="section-subtitle">
              Frontend engineering forms the core of my web workflow, supported by backend,
              programming, and applied AI/ML tools.
            </p>
          </div>

          <div className="skills-filter" role="tablist" aria-label="Filter skills by category">
            <Button
              variant={activeSkillCategory === 'all' ? 'primary' : 'outline'}
              size="sm"
              role="tab"
              aria-selected={activeSkillCategory === 'all'}
              onClick={() => setActiveSkillCategory('all')}
            >
              All Categories
            </Button>
            {skillCategories.map((category) => (
              <Button
                key={category.id}
                variant={activeSkillCategory === category.id ? 'primary' : 'outline'}
                size="sm"
                role="tab"
                aria-selected={activeSkillCategory === category.id}
                onClick={() => setActiveSkillCategory(category.id)}
              >
                {category.label}
              </Button>
            ))}
          </div>

          <div className="skills-grid">
            {visibleSkillCategories.map((category) => {
              const IconComponent = SKILL_ICON_MAP[category.icon] || Code2;
              return (
                <Card
                  key={category.id}
                  as="article"
                  variant={category.isPrimary ? 'featured' : 'interactive'}
                  header={
                    <>
                      <h3 className="skill-category__title">
                        <span className="skill-category__icon" aria-hidden="true">
                          <IconComponent size={17} />
                        </span>
                        {category.label}
                      </h3>
                      {category.isPrimary && (
                        <span className="badge badge--accent">Primary Stack</span>
                      )}
                    </>
                  }
                >
                  <p className="skill-category__desc">{category.description}</p>
                  <ul className="skill-pills" aria-label={`${category.label} skills`}>
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`skill-pill ${category.isPrimary ? 'skill-pill--primary' : ''}`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Selected Projects</span>
            <h2 className="section-title">Practical applications I&apos;ve built</h2>
            <p className="section-subtitle">
              A focused look at web platforms, verification systems, and applied machine learning
              applications.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience / Internships Section */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Experience &amp; Internships</span>
            <h2 className="section-title">Internship history</h2>
            <p className="section-subtitle">
              Organizations where I have completed internships. Specific timelines and detailed
              deliverables are kept honest with placeholders until verified.
            </p>
          </div>

          <div className="experience-grid">
            {profile.experiences.map((exp) => (
              <Card
                key={exp.id}
                as="article"
                variant="interactive"
                header={
                  <>
                    <span className="badge badge--cyan">
                      <Briefcase size={13} aria-hidden="true" />
                      Internship
                    </span>
                    {exp.isPlaceholder && (
                      <span className="badge badge--warning">{exp.period}</span>
                    )}
                  </>
                }
              >
                <h3 className="experience-card__role">{exp.role}</h3>
                <p className="experience-card__company">{exp.company}</p>
                <p className="experience-card__note">{exp.summary}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Project Blog CTA Banner */}
      <section className="section" aria-label="Technical Blog">
        <div className="container">
          <div className="blog-banner">
            <div>
              <span className="badge badge--accent" style={{ marginBottom: '0.75rem' }}>
                React Mini Project
              </span>
              <h2 className="blog-banner__title">Explore the Interactive Engineering Blog</h2>
              <p className="blog-banner__text">
                Built as part of Week 1 Frontend Fundamentals—browse 12 articles with live search,
                category filtering, date sorting, and an accessible reading modal.
              </p>
            </div>
            <Button to="/blog" variant="primary" size="lg">
              Open Blog UI
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Get in touch</h2>
            <p className="section-subtitle">
              Have a project idea, collaboration, or frontend opportunity? Use the validated form
              below or connect directly through my profiles.
            </p>
          </div>

          <div className="contact-grid">
            <div>
              <Card variant="default">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    marginBottom: '0.45rem',
                  }}
                >
                  Direct Profiles
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  Connect with me on GitHub, LinkedIn, or view my GitHub Pages portfolio.
                </p>

                <div className="contact-info__list">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info__item"
                  >
                    <span className="contact-info__icon" aria-hidden="true">
                      <GitHubIcon size={18} />
                    </span>
                    <div>
                      <div className="contact-info__label">GitHub</div>
                      <div className="contact-info__value">github.com/BhaveshSawant20</div>
                    </div>
                  </a>

                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info__item"
                  >
                    <span className="contact-info__icon" aria-hidden="true">
                      <LinkedInIcon size={18} />
                    </span>
                    <div>
                      <div className="contact-info__label">LinkedIn</div>
                      <div className="contact-info__value">linkedin.com/in/bhaveshsawant20</div>
                    </div>
                  </a>

                  <a
                    href={profile.links.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info__item"
                  >
                    <span className="contact-info__icon" aria-hidden="true">
                      <Globe size={18} />
                    </span>
                    <div>
                      <div className="contact-info__label">Portfolio</div>
                      <div className="contact-info__value">bhaveshsawant20.github.io</div>
                    </div>
                  </a>
                </div>
              </Card>
            </div>

            <Card variant="featured">
              <Form submitLabel="Send Message" />
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
