import { useEffect, useState } from 'react';

interface AnimalSketch {
  viewBox: string;
  outlines: string[];
}

interface SkillNoteAnimalProps {
  name: string;
  animate: boolean;
}

const strokeDuration: number = 340;
const strokeInterval: number = 25;

function readSketch(source: string): AnimalSketch | null {
  const svg: Element = new DOMParser().parseFromString(
    source,
    'image/svg+xml',
  ).documentElement;
  const viewBox: string | null = svg.getAttribute('viewBox');
  if (svg.localName !== 'svg' || !viewBox) return null;

  const outlines: string[] = Array.from(
    svg.querySelectorAll('g[stroke] > path'),
  )
    .map((path: Element): string | null => path.getAttribute('d'))
    .filter((outline: string | null): outline is string => Boolean(outline));
  return outlines.length > 0 ? { viewBox, outlines } : null;
}

export function SkillNoteAnimal({
  name,
  animate,
}: SkillNoteAnimalProps): React.JSX.Element {
  const [sketch, setSketch] = useState<AnimalSketch | null>();
  const src: string = `../bosdieren/${name}.svg`;

  useEffect((): (() => void) | void => {
    if (!animate) return;

    const request: AbortController = new AbortController();
    void fetch(src, { signal: request.signal })
      .then(async (response: Response): Promise<AnimalSketch | null> =>
        response.ok ? readSketch(await response.text()) : null,
      )
      .then((result: AnimalSketch | null): void => {
        if (!request.signal.aborted) setSketch(result);
      })
      .catch((): void => {
        if (!request.signal.aborted) setSketch(null);
      });

    return (): void => request.abort();
  }, [animate, src]);

  const colorDelay: string | undefined = sketch
    ? `${strokeDuration + (sketch.outlines.length - 1) * strokeInterval}ms`
    : undefined;
  const sketchState: 'loading' | 'ready' | undefined =
    !animate || sketch === null ? undefined : sketch ? 'ready' : 'loading';

  return (
    <span
      className="skills-note-animal"
      data-sketch={sketchState}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        width="96"
        height="72"
        style={{ animationDelay: colorDelay }}
      />
      {sketch && (
        <svg viewBox={sketch.viewBox} style={{ animationDelay: colorDelay }}>
          {sketch.outlines.map((outline: string, index: number) => (
            <path
              key={index}
              d={outline}
              pathLength="1"
              style={{
                animationDelay: `${index * strokeInterval}ms`,
                animationDuration: `${strokeDuration}ms`,
              }}
            />
          ))}
        </svg>
      )}
    </span>
  );
}
