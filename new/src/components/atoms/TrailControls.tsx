import { useEffect, useRef, useState } from 'react';
import type { TrailLight } from '../../lib/trailLight';

interface ThemeToggleProps {
  light: TrailLight;
  floating: boolean;
  onToggleLight: () => void;
}

export function ThemeToggle({
  light,
  floating,
  onToggleLight,
}: ThemeToggleProps): React.JSX.Element {
  return (
    <button
      className="theme-toggle"
      data-floating={floating || undefined}
      type="button"
      aria-label="Donkere modus"
      title={
        light === 'night'
          ? 'Lichte modus inschakelen'
          : 'Donkere modus inschakelen'
      }
      aria-pressed={light === 'night'}
      onClick={onToggleLight}
    >
      <span data-light-icon="day" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
        </svg>
      </span>
      <span data-light-icon="night" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M20 15.5A8.5 8.5 0 0 1 9 4a8.6 8.6 0 1 0 11 11.5Z" />
        </svg>
      </span>
    </button>
  );
}

export function TrailCompass(): React.JSX.Element {
  const marker = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!marker.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span className="trail-compass-marker" ref={marker} aria-hidden="true" />
      <a
        className="trail-compass"
        href="#bovenaan"
        aria-label="Terug naar het begin van de wandeling"
        data-visible={visible || undefined}
      >
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" />
          <path d="M16 6l5 13-5-3-5 3Z" fill="currentColor" />
          <path d="M16 26v-5M6 16h2m16 0h2" stroke="currentColor" />
        </svg>
      </a>
    </>
  );
}
