import { useState } from 'react';
import { projects, type Project } from '../../data/content';
import { skillTrailAnimals } from '../../data/skillTrailAnimals';
import { ProjectEntry } from '../molecules/ProjectEntry';
import { GithubProjects } from '../organisms/GithubProjects';
import { ProjectDetailsDialog } from '../organisms/ProjectDetailsDialog';

export function ProjectsPage(): React.JSX.Element {
  const [openProject, setOpenProject] = useState<{
    project: Project;
    trigger: HTMLButtonElement;
  } | null>(null);
  return (
    <>
      <section className="page-intro project-intro">
        <div className="container">
          <div className="section-heading">
            <h1>Mijn projecten</h1>
          </div>
        </div>
      </section>
      <section
        className="section project-section"
        aria-labelledby="projecten-titel"
      >
        <div className="container">
          <h2 id="projecten-titel">Mijn belangrijkste projecten</h2>
          <div className="project-route">
            <svg
              className="project-route-path"
              viewBox="0 0 48 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M24 0C0 32 48 58 24 91S48 149 24 182 0 239 24 273 48 331 24 365 0 426 24 459 48 519 24 552 8 583 24 600"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {projects.map(
              (project: Project, index: number): React.JSX.Element => (
                <ProjectEntry
                  key={project.name}
                  project={project}
                  animal={skillTrailAnimals[index % skillTrailAnimals.length]}
                  onOpenDetails={(trigger: HTMLButtonElement): void => {
                    setOpenProject({ project, trigger });
                  }}
                />
              ),
            )}
          </div>
        </div>
      </section>
      {openProject && (
        <ProjectDetailsDialog
          key={openProject.project.name}
          page="projecten"
          project={openProject.project}
          returnFocus={openProject.trigger}
          onClose={(): void => setOpenProject(null)}
        />
      )}
      <GithubProjects />
    </>
  );
}
