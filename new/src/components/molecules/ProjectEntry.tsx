import type { Project } from '../../data/content';
import { PortfolioImage } from '../atoms/PortfolioImage';

interface ProjectEntryProps {
  project: Project;
  animal: { name: string; track: string };
  onOpenDetails: (trigger: HTMLButtonElement) => void;
}
export function ProjectEntry({
  project,
  animal,
  onOpenDetails,
}: ProjectEntryProps): React.JSX.Element {
  const image: string | undefined =
    project.coverImage ?? project.galleryImages?.find(Boolean);
  const linkLabel: string = project.linkLabel ?? 'Bekijk project';
  const signTitle: string = project.name.replace(
    'Spelersmanagementsysteem',
    'Spelers\u00admanagement\u00adsysteem',
  );

  return (
    <article className="project-entry">
      <svg className="project-track" viewBox="0 0 24 24" aria-hidden="true">
        <path d={animal.track} />
      </svg>
      <div className="project-waypoint">
        <h3 aria-label={project.name}>{signTitle}</h3>
        <div className="project-waypoint-animal" aria-hidden="true">
          <img
            src={`../bosdieren/${animal.name}.svg`}
            alt=""
            width="90"
            height="80"
            loading="lazy"
            decoding="async"
          />
          <svg viewBox="0 0 84 23">
            <path
              d="M1 22q4-7 11-2 2-7 7-5l7 7Zm61 0 4-6 7 1 4 5Z"
              fill="#b09b7d"
            />
            <path
              d="M5 22q0-6-4-10m4 10 5-6m69 6q0-7 4-12m-4 12-5-8"
              fill="none"
              stroke="#607c5c"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <div className="project-content">
        {image && (
          <PortfolioImage
            src={`../${image}`}
            alt={`Afbeelding van ${project.name}`}
            aspectRatio="16 / 10"
            className="project-field-photo"
          />
        )}
        <p>{project.description}</p>
        {project.contribution && (
          <p className="contribution">
            <strong>Mijn bijdrage</strong> — {project.contribution}
          </p>
        )}
        <ul className="tags" aria-label="Technologieën">
          {project.technologies.map((technology: string): React.JSX.Element => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="project-entry-actions">
          <button
            className="text-link project-details-link"
            type="button"
            aria-haspopup="dialog"
            aria-label={`Bekijk dossier: ${project.name}`}
            onClick={(event): void => onOpenDetails(event.currentTarget)}
          >
            Bekijk dossier <span aria-hidden="true">→</span>
          </button>
          {project.url && (
            <a
              className="text-link"
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${linkLabel}: ${project.name}`}
            >
              {linkLabel} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
