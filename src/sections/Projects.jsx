import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlowCard from '../components/GlowCard';
import Reveal from '../components/Reveal';

/** One project card with a generated cover, description, tags and links. */
function ProjectCard({ project }) {
  const { Icon, title, date, description, tech, githubUrl, liveUrl, hue } = project;

  return (
    <GlowCard as="article" className="project-card" style={{ '--hue': hue }}>
      <div className="project-card__cover" aria-hidden="true">
        <Icon className="project-card__icon" />
        <span className="project-card__date">{date}</span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__text">{description}</p>

        <ul className="chip-list project-card__tags" aria-label="Technologies used">
          {tech.map((item) => (
            <li key={item} className="chip chip--small">
              {item}
            </li>
          ))}
        </ul>

        <div className="project-card__actions">
          {liveUrl ? (
            <a href={liveUrl} className="btn-glow btn-glow--small" target="_blank" rel="noopener noreferrer">
              <FaExternalLinkAlt aria-hidden="true" /> Live demo
            </a>
          ) : (
            <span className="btn-glow btn-glow--small is-disabled" aria-disabled="true" title="Add your live link in portfolioData.js">
              <FaExternalLinkAlt aria-hidden="true" /> Demo coming soon
            </span>
          )}
          {githubUrl && (
            <a href={githubUrl} className="btn-glass btn-glass--small" target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          )}
        </div>
      </div>
    </GlowCard>
  );
}

export default function Projects({ data }) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          title="Projects"
          subtitle="Things I have built to practise, learn and solve real problems."
        />

        <div className="row g-4">
          {data.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 90} className="col-md-6 col-xl-4">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
