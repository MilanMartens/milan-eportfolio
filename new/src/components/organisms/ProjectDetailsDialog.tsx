import { useLayoutEffect, useRef, useState } from 'react';
import type { Project } from '../../data/content';
import { slugify } from '../../lib/slug';

interface ProjectDetailsDialogProps {
  project: Project;
  onClose: () => void;
  returnFocus?: HTMLButtonElement | null;
  page: 'home' | 'projecten';
}

export function ProjectDetailsDialog({
  project,
  onClose,
  returnFocus,
  page,
}: ProjectDetailsDialogProps): React.JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const zoomRef = useRef<HTMLButtonElement>(null);
  const restoreGalleryFocus = useRef<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string>();
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [maximized, setMaximized] = useState<boolean>(false);
  const prefix: string = page === 'home' ? './' : '../';
  const sources: string[] = [
    ...new Set(
      [project.coverImage, ...(project.galleryImages ?? [])].filter(
        (image): image is string => Boolean(image),
      ),
    ),
  ].filter((image: string): boolean => !failedImages.includes(image));
  const activeImage: string | undefined =
    sources.find((image: string): boolean => image === selectedImage) ??
    sources[0];
  const hasMultipleImages: boolean = sources.length > 1;
  const zoomed: boolean = maximized && Boolean(activeImage);
  const titleId: string = `project-${slugify(project.name)}-title`;

  useLayoutEffect((): (() => void) | void => {
    const dialog: HTMLDialogElement | null = dialogRef.current;
    if (!dialog) return;
    const opener: HTMLElement | null =
      returnFocus ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    dialog.showModal();
    closeRef.current?.focus();
    return (): void => {
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [returnFocus]);

  useLayoutEffect((): void => {
    if (!zoomed && restoreGalleryFocus.current) {
      (zoomRef.current ?? closeRef.current)?.focus();
      restoreGalleryFocus.current = false;
    }
  }, [zoomed]);

  function changeImage(offset: number): void {
    if (!activeImage || !hasMultipleImages) return;
    const index: number = sources.indexOf(activeImage);
    setSelectedImage(
      sources[(index + offset + sources.length) % sources.length],
    );
  }

  function closeCurrentView(): void {
    if (zoomed) {
      restoreGalleryFocus.current = true;
      setMaximized(false);
    } else {
      onClose();
    }
  }

  function discardImage(image: string): void {
    if (zoomed && sources.length === 1) closeCurrentView();
    setFailedImages((failed: string[]): string[] =>
      failed.includes(image) ? failed : [...failed, image],
    );
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeCurrentView();
    } else if (
      hasMultipleImages &&
      (zoomed ||
        (event.target instanceof Element &&
          event.target.closest('.project-gallery'))) &&
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    ) {
      event.preventDefault();
      changeImage(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (event.key === 'Tab') {
      const buttons: NodeListOf<HTMLElement> =
        event.currentTarget.querySelectorAll('button:not([disabled]), a[href]');
      const first: HTMLElement | undefined = buttons[0];
      const last: HTMLElement | undefined = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  }

  const arrows: React.JSX.Element | null = hasMultipleImages ? (
    <>
      <button
        className="project-gallery-arrow prev"
        type="button"
        onClick={(): void => changeImage(-1)}
        aria-label="Vorige foto"
      />
      <button
        className="project-gallery-arrow next"
        type="button"
        onClick={(): void => changeImage(1)}
        aria-label="Volgende foto"
      />
    </>
  ) : null;

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
      onKeyDown={handleKeyDown}
      onCancel={(event): void => {
        event.preventDefault();
        closeCurrentView();
      }}
      onClick={(event): void => {
        if (event.target !== event.currentTarget) return;
        const bounds: DOMRect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        ) {
          closeCurrentView();
        }
      }}
    >
      <div className="project-dialog-top">
        <div>
          <span className="eyebrow">Projectdossier</span>
          <h2 id={titleId}>{project.name}</h2>
        </div>
        <button
          className="project-dialog-close"
          ref={closeRef}
          type="button"
          onClick={closeCurrentView}
        >
          {zoomed ? 'Sluit afbeelding' : 'Sluiten'}
        </button>
      </div>

      <div className={`project-dialog-grid${zoomed ? '' : ' has-gallery'}`}>
        {activeImage ? (
          <div
            className={zoomed ? 'project-gallery is-zoomed' : 'project-gallery'}
          >
            <div className="project-gallery-main-wrap">
              {arrows}
              {zoomed ? (
                <img
                  className="project-gallery-image"
                  src={`${prefix}${activeImage}`}
                  alt={`Afbeelding ${sources.indexOf(activeImage) + 1} van ${project.name}`}
                  onError={(): void => discardImage(activeImage)}
                />
              ) : (
                <button
                  className="project-gallery-main-button"
                  ref={zoomRef}
                  type="button"
                  aria-label="Vergroot afbeelding"
                  onClick={(): void => {
                    setMaximized(true);
                    closeRef.current?.focus();
                  }}
                >
                  <img
                    className="project-gallery-image"
                    src={`${prefix}${activeImage}`}
                    alt={`Afbeelding ${sources.indexOf(activeImage) + 1} van ${project.name}`}
                    onError={(): void => discardImage(activeImage)}
                  />
                </button>
              )}
            </div>
            {hasMultipleImages && (
              <p className="project-gallery-position" role="status">
                Afbeelding {sources.indexOf(activeImage) + 1} van{' '}
                {sources.length}
              </p>
            )}
            {!zoomed && hasMultipleImages && (
              <div
                className="project-gallery-thumbs"
                role="group"
                aria-label="Kies een afbeelding"
              >
                {sources.map(
                  (image: string, index: number): React.JSX.Element => (
                    <button
                      key={image}
                      className="project-thumb"
                      type="button"
                      aria-label={`Toon afbeelding ${index + 1}`}
                      aria-current={image === activeImage ? 'true' : undefined}
                      onClick={(): void => setSelectedImage(image)}
                    >
                      <img
                        src={`${prefix}${image}`}
                        alt=""
                        onError={(): void => discardImage(image)}
                      />
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="project-preview-placeholder">
            <p>Nog geen projectbeeld beschikbaar.</p>
          </div>
        )}

        {!zoomed && (
          <div className="project-dialog-content">
            <p>{project.description}</p>
            {project.details && project.details.length > 0 && (
              <>
                <h3>Projectdetails</h3>
                <ul className="project-details">
                  {project.details.map((item: string): React.JSX.Element => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {project.contribution && (
              <>
                <h3>Mijn bijdrage</h3>
                <p>{project.contribution}</p>
              </>
            )}
            <h3>Technologieën</h3>
            <ul className="tags" aria-label="Technologieën">
              {project.technologies.map(
                (technology: string): React.JSX.Element => (
                  <li key={technology}>{technology}</li>
                ),
              )}
            </ul>
            {project.url && (
              <a
                className="button primary"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                {project.linkLabel ?? 'Bekijk project'}{' '}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
