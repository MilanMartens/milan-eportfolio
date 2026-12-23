import { useId } from 'react';
import kookaburraSvg from '../../assets/kookaburra_animatie.svg?raw';
import kookaburraUrl from '../../assets/kookaburra_animatie.svg?url';
import landscapeUrl from '../../assets/bosroute.svg?no-inline';

const birdArtwork = kookaburraSvg.slice(
  kookaburraSvg.indexOf('>') + 1,
  kookaburraSvg.lastIndexOf('</svg>'),
);

function artworkFor(id: string): string {
  // Scope the gradients, the animated parts and their CSS to this bird.
  return birdArtwork
    .replace(/id="([\w-]+)"/g, `id="${id}-$1"`)
    .replace(/url\(#([\w-]+)\)/g, `url(#${id}-$1)`)
    .replace(
      /#(bird-flight-root|front-wing|tail-assembly|bird-feet)\s*\{/g,
      `[id="${id}-$1"] {`,
    );
}

interface FlightRoute {
  name: string;
  path: string;
  duration: number;
  phase: number;
  width: number;
  facing: 1 | -1;
  behindCanopy: boolean;
  fadeEnd: number;
  perch?: number;
}

// Distances and heights are in the 500 × 460 coordinate space of bosroute.svg.
const routes: FlightRoute[] = [
  {
    name: 'low',
    path: 'M-28 299C42 305 78 264 145 276S218 305 283 277 368 231 438 249 483 267 528 242',
    duration: 11,
    phase: 3.8,
    width: 24,
    facing: 1,
    behindCanopy: false,
    fadeEnd: 0.58,
  },
  {
    name: 'canopy',
    path: 'M528 218C455 235 429 177 364 193S272 233 210 213 135 157 83 181 18 233-28 217',
    duration: 14,
    phase: 6.5,
    width: 18,
    facing: -1,
    behindCanopy: true,
    fadeEnd: 1.15,
    perch: 0,
  },
  {
    name: 'high',
    path: 'M-24 151C50 123 83 166 140 148S210 103 266 126 339 157 394 137 482 119 524 144',
    duration: 17,
    phase: 5.4,
    width: 13,
    facing: 1,
    behindCanopy: true,
    fadeEnd: 1.15,
    perch: 1,
  },
];

export function ForestBirds({
  artworkId,
}: {
  artworkId: string;
}): React.JSX.Element {
  const foregroundMask: string = useId();
  const canopyMask: string = useId();

  return (
    <g className="forest-birds" aria-hidden="true">
      <defs>
        <mask id={foregroundMask}>
          <rect width="500" height="460" fill="white" />
          <use href={`${landscapeUrl}#foreground-pines`} fill="black" />
        </mask>
        <mask id={canopyMask}>
          <rect width="500" height="460" fill="white" />
          <use href={`${landscapeUrl}#foreground-pines`} fill="black" />
          <use href={`${landscapeUrl}#canopy-pines`} fill="black" />
        </mask>
        {routes.flatMap((route) => {
          if (route.perch === undefined) return [];
          const id = `${artworkId}-${route.perch}`;
          return (
            <svg
              key={id}
              id={id}
              x={-route.width / 2}
              y={-route.width / 2}
              width={route.width}
              height={route.width}
              viewBox="-40 -30 700 660"
              data-perch-artwork={route.perch}
              dangerouslySetInnerHTML={{ __html: artworkFor(id) }}
            />
          );
        })}
      </defs>
      {routes.map((route: FlightRoute): React.JSX.Element => (
        <g
          key={route.name}
          className={`forest-flight forest-flight-${route.name}`}
          data-fade-end={route.fadeEnd}
          data-perch-source={route.perch}
          mask={`url(#${route.behindCanopy ? canopyMask : foregroundMask})`}
        >
          <g className="forest-flight-position">
            <animateMotion
              path={route.path}
              dur={`${route.duration}s`}
              begin={`-${route.phase}s`}
              repeatCount="indefinite"
            />
            {/* Keep a measurable flight box when the offscreen artwork is suspended. */}
            <rect
              x={-route.width / 2}
              y={-route.width / 2}
              width={route.width}
              height={route.width}
              fill="none"
            />
            <g transform={`scale(${route.facing} 1)`}>
              <g className="forest-flight-art">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-8;5;-3;-8"
                  calcMode="spline"
                  keyTimes="0;0.333;0.667;1"
                  keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1"
                  dur={`${route.duration / 3}s`}
                  repeatCount="indefinite"
                />
                {route.perch === undefined ? (
                  <image
                    href={kookaburraUrl}
                    x={-route.width / 2}
                    y={-route.width / 2}
                    width={route.width}
                    height={route.width}
                  />
                ) : (
                  <use href={`#${artworkId}-${route.perch}`} />
                )}
              </g>
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}

export function PerchingBirds({
  artworkId,
}: {
  artworkId: string;
}): React.JSX.Element {
  return (
    <g
      className="forest-perching-birds"
      aria-hidden="true"
      pointerEvents="none"
    >
      {[0, 1].map((index) => (
        <g key={index} data-perch-bird={index} visibility="hidden">
          <use
            className="forest-perch-flight"
            href={`#${artworkId}-${index}`}
          />
        </g>
      ))}
    </g>
  );
}
