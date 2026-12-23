import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { githubUrl, linkedinUrl } from '../../data/content';
import { pageHref, type Page } from '../../lib/navigation';
import type { TrailLight } from '../../lib/trailLight';
import { ThemeToggle } from '../atoms/TrailControls';
import { LandscapeHill } from '../atoms/LandscapeHill';
interface LayoutProps {
  page: Page;
  children: React.ReactNode;
}

function readLight(): TrailLight {
  return document.documentElement.dataset.theme === 'night' ? 'night' : 'day';
}

function subscribeToLight(onChange: () => void): () => void {
  const observer: MutationObserver = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return (): void => observer.disconnect();
}

export function Layout({ page, children }: LayoutProps): React.JSX.Element {
  const light: TrailLight = useSyncExternalStore(
    subscribeToLight,
    readLight,
    (): TrailLight => 'day',
  );
  const [floatingTheme, setFloatingTheme] = useState<boolean>(false);
  const header = useRef<HTMLElement>(null);

  function toggleTheme(): void {
    const next: TrailLight = readLight() === 'day' ? 'night' : 'day';
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('portfolio-trail-light', next);
    } catch {
      // The current page still works when storage is disabled.
    }
  }

  useLayoutEffect((): (() => void) | undefined => {
    const element: HTMLElement | null = header.current;
    if (page !== 'home' || !element) return;
    const update = (): void => {
      setFloatingTheme(element.getBoundingClientRect().bottom <= 0);
    };
    update();
    if (typeof IntersectionObserver === 'undefined') {
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      return (): void => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      };
    }

    const observer: IntersectionObserver = new IntersectionObserver(
      ([entry]) => {
        setFloatingTheme(
          !entry.isIntersecting && entry.boundingClientRect.bottom <= 0,
        );
      },
    );
    observer.observe(element);
    return (): void => observer.disconnect();
  }, [page]);

  const links: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'over', label: 'Over mij' },
    { page: 'projecten', label: 'Projecten' },
    { page: 'contact', label: 'Contact' },
  ];
  return (
    <>
      {page === 'home' && (
        <span id="bovenaan" tabIndex={-1} aria-label="Begin van de pagina" />
      )}
      <a className="skip-link" href="#main">
        Ga naar inhoud
      </a>
      <header className="header" ref={header}>
        <div className="container header-inner">
          <a className="brand" href={pageHref(page, 'home')}>
            <span className="brand-mark">
              M<span>.</span>
            </span>
            <span>
              MILAN MARTENS<small>PORTFOLIO / VAN VELD TOT AVONTUUR</small>
            </span>
          </a>
          <nav aria-label="Hoofdnavigatie">
            {links.map(
              (link: { page: Page; label: string }): React.JSX.Element => (
                <a
                  key={link.page}
                  href={pageHref(page, link.page)}
                  aria-current={page === link.page ? 'page' : undefined}
                >
                  {link.label}
                </a>
              ),
            )}
            <span className="theme-toggle-slot">
              <ThemeToggle
                light={light}
                floating={page === 'home' && floatingTheme}
                onToggleLight={toggleTheme}
              />
            </span>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      {page !== 'home' && (
        <footer className="site-footer">
          <LandscapeHill className="footer-hill" />
          <div className="container footer-inner">
            <div>
              <a className="footer-name" href={pageHref(page, 'home')}>
                Milan Martens<span>.</span>
              </a>
              <p>Gebouwd met nieuwsgierigheid en teamwork.</p>
            </div>
            <div className="footer-links">
              <a href={githubUrl} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </footer>
      )}
    </>
  );
}
