import { useEffect, useRef, useState } from 'react';
import {
  githubUrl,
  linkedinUrl,
  projects,
  type Project,
} from '../../data/content';
import { pageHref } from '../../lib/navigation';
import { TrailCompass } from '../atoms/TrailControls';
import { ProjectCard } from '../molecules/ProjectCard';
import { ForestWalk } from '../organisms/ForestWalk';
import { ProjectDetailsDialog } from '../organisms/ProjectDetailsDialog';

export function Home(): React.JSX.Element {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [showFeatured, setShowFeatured] = useState<boolean>(false);
  const featuredDialog = useRef<HTMLDialogElement>(null);
  const featuredHeading = useRef<HTMLHeadingElement>(null);
  const featuredTrigger = useRef<HTMLButtonElement>(null);

  useEffect((): void => {
    const dialog: HTMLDialogElement | null = featuredDialog.current;
    if (!dialog || dialog.open === showFeatured) return;
    if (showFeatured) {
      dialog.showModal();
      featuredHeading.current?.focus();
    } else {
      dialog.close();
      if (!openProject) featuredTrigger.current?.focus({ preventScroll: true });
    }
  }, [openProject, showFeatured]);

  return (
    <>
      <div className="forest-journey">
        <div className="forest-scene">
          <div className="forest-stage">
            <ForestWalk />
            <div className="forest-depth" aria-hidden="true" />
          </div>
          <div className="journey-chapters">
            <section className="hero">
              <div className="container hero-grid">
                <div className="hero-copy journey-bubble">
                  <h1>Ik ben Milan Martens</h1>
                  <p>
                    Ik studeer Toegepaste Informatica aan Thomas More. Als iets
                    niet werkt, zoek ik graag uit waarom.
                  </p>
                </div>
              </div>
            </section>
            <section
              className="container journey-stop"
              aria-labelledby="interesses-onderweg"
            >
              <div className="journey-stop-copy journey-bubble">
                <h2 id="interesses-onderweg">Wat ik graag doe</h2>
                <p>
                  Ik probeer graag nieuwe wandelroutes. In Guild Wars 2 verken
                  ik Tyria het liefst samen met anderen.
                </p>
              </div>
            </section>
            <section
              className="container journey-stop"
              aria-labelledby="vaardigheden-onderweg"
            >
              <div className="journey-stop-copy journey-bubble">
                <h2 id="vaardigheden-onderweg">Waar ik mee werk</h2>
                <p>
                  Ik bouw webapps met Laravel en Livewire en gebruik SQL voor
                  databanken.
                </p>
                <a className="text-link" href={pageHref('home', 'over')}>
                  Over mij ↗
                </a>
              </div>
            </section>
            <section
              className="container journey-stop"
              aria-labelledby="projecten-onderweg"
            >
              <div className="journey-stop-copy journey-bubble">
                <h2 id="projecten-onderweg">Mijn webapps</h2>
                <p>
                  Ik werkte aan betalingen via Stripe voor Feest op Tafel. Bij
                  RugbyPulse bracht ik gegevens samen in dashboards.
                </p>
                <div className="actions">
                  <button
                    ref={featuredTrigger}
                    type="button"
                    className="button primary"
                    aria-haspopup="dialog"
                    aria-controls="uitgelichte-projecten"
                    onClick={(): void => setShowFeatured(true)}
                  >
                    Bekijk twee projecten
                  </button>
                </div>
              </div>
            </section>
            <section
              className="container journey-stop"
              aria-labelledby="meer-werk-onderweg"
            >
              <div className="journey-stop-copy journey-bubble">
                <h2 id="meer-werk-onderweg">Andere projecten</h2>
                <p>
                  Ik hielp een spelerssysteem ontwerpen voor KVV Rauw. Ik bracht
                  ook historische gegevens van de Giro d’Italia in beeld.
                </p>
                <a className="text-link" href={pageHref('home', 'projecten')}>
                  Alle projecten ↗
                </a>
              </div>
            </section>
            <section
              className="container journey-stop"
              aria-labelledby="contact-onderweg"
            >
              <div className="journey-stop-copy journey-bubble">
                <h2 id="contact-onderweg">Even kennismaken?</h2>
                <p>
                  Ik maak graag kennis. Wil je iets vragen over mijn werk? Stuur
                  me gerust een bericht op LinkedIn. Ik deel mijn code op
                  GitHub.
                </p>
                <div className="actions">
                  <a
                    className="button primary"
                    href={pageHref('home', 'contact')}
                  >
                    Neem contact op ↗
                  </a>
                  <a
                    className="text-link"
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    className="text-link"
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
        <TrailCompass />
      </div>
      <dialog
        ref={featuredDialog}
        className="featured-dialog"
        id="uitgelichte-projecten"
        aria-labelledby="uitgelichte-projecten-titel"
        onCancel={(event: React.SyntheticEvent<HTMLDialogElement>): void => {
          event.preventDefault();
          setShowFeatured(false);
        }}
      >
        <div className="featured-dialog-header">
          <h2
            id="uitgelichte-projecten-titel"
            ref={featuredHeading}
            tabIndex={-1}
          >
            Een eerste blik op mijn projecten
          </h2>
          <button
            className="project-dialog-close"
            type="button"
            onClick={(): void => setShowFeatured(false)}
          >
            Sluiten
          </button>
        </div>
        <p>
          Van rugbywerking tot eventorganisatie: twee projecten waar ik aan
          werkte.
        </p>
        <div className="featured-projects">
          {showFeatured &&
            projects.slice(0, 2).map((project: Project): React.JSX.Element => (
              <ProjectCard
                key={project.name}
                project={project}
                page="home"
                onOpen={(): void => {
                  setShowFeatured(false);
                  setOpenProject(project);
                }}
              />
            ))}
        </div>
        <a className="text-link" href={pageHref('home', 'projecten')}>
          Alle projecten bekijken <span>↗</span>
        </a>
      </dialog>
      {openProject && (
        <ProjectDetailsDialog
          key={openProject.name}
          page="home"
          project={openProject}
          onClose={(): void => {
            setOpenProject(null);
            setShowFeatured(true);
          }}
        />
      )}
    </>
  );
}
