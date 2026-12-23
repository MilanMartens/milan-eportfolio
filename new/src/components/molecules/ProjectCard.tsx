import type { Project } from '../../data/content';
import { PortfolioImage } from '../atoms/PortfolioImage';

interface ProjectCardProps {
  project: Project;
  page: 'home' | 'projecten';
  onOpen: () => void;
}

export function ProjectCard({
  project,
  page,
  onOpen,
}: ProjectCardProps): React.JSX.Element {
  const prefix: string = page === 'home' ? './' : '../';
  return (
    <article className="project-card">
      <button className="project-card-button" type="button" onClick={onOpen}>
        <PortfolioImage
          src={
            project.coverImage ? `${prefix}${project.coverImage}` : undefined
          }
          alt={`Cover van ${project.name}`}
          aspectRatio="16 / 10"
          className="project-card-image"
        />
        <div className="project-card-body">
          <span className="eyebrow">EEN PROJECT /</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <span className="project-card-cta">Bekijk dossier ↗</span>
        </div>
      </button>
    </article>
  );
}
