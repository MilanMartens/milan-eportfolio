import { gsap } from 'gsap/gsap-core';
import { benchPerches } from './overlookBench';

interface FlightPose {
  x: number;
  y: number;
  angle: number;
  scale: number;
  folded: number;
  heading: number;
}

interface FlightSample {
  x: number;
  y: number;
}

const mix = gsap.utils.interpolate;
const smooth = gsap.parseEase('sine.inOut');

export function createOverlookBirdMotion(landscape: HTMLElement) {
  const scene = landscape.querySelector<SVGSVGElement>('svg.forest-figures');
  if (!scene) return;

  const birds = benchPerches.flatMap((perch, index) => {
    const source = scene.querySelector<SVGGElement>(
      `[data-perch-source="${index}"]`,
    );
    const art = source?.querySelector<SVGGElement>('.forest-flight-art');
    const motion = source?.querySelector('animateMotion');
    const artwork = scene.querySelector<SVGSVGElement>(
      `[data-perch-artwork="${index}"]`,
    );
    const overlay = scene.querySelector<SVGGElement>(
      `[data-perch-bird="${index}"]`,
    );
    const flying = overlay?.querySelector<SVGUseElement>(
      '.forest-perch-flight',
    );
    if (!source || !art || !artwork || !overlay || !flying) return [];

    const facing = index === 0 ? -1 : 1;
    const artworkScale: number = artwork.width.baseVal.value / 700;
    // At full extension the folded artwork's claws meet at (272, 440.6).
    // Keep the birds facing outwards, away from the seated walker.
    const landing: FlightPose = {
      x: perch.x + facing * 38 * artworkScale,
      y: perch.y - 140.6 * artworkScale,
      angle: 0,
      scale: 1,
      folded: 1,
      heading: facing,
    };
    let pose: FlightPose | undefined;
    let animation: gsap.core.Tween | undefined;
    let flightSamples: FlightSample[] | undefined;
    const flightDuration: number = Number.parseFloat(
      motion?.getAttribute('dur') ?? '',
    );
    const flightStart: number = Number.parseFloat(
      motion?.getAttribute('begin') ?? '',
    );

    const sampleFlight = (): FlightPose | undefined => {
      const pathData: string | null | undefined = motion?.getAttribute('path');
      if (!pathData || !Number.isFinite(flightStart) || !(flightDuration > 0))
        return;
      if (!flightSamples) {
        const path: SVGPathElement = document.createElementNS(
          'http://www.w3.org/2000/svg',
          'path',
        );
        path.setAttribute('d', pathData);
        const length: number = path.getTotalLength();
        if (!(length > 0)) return;
        flightSamples = Array.from(
          { length: 193 },
          (_, i: number): FlightSample =>
            path.getPointAtLength((length * i) / 192),
        );
      }
      // animateMotion uses a paced path on the SVG clock. Sampling that same
      // path avoids geometry/layout reads on every frame of the return.
      const time: number = Math.max(0, scene.getCurrentTime() - flightStart);
      const index: number =
        ((time % flightDuration) / flightDuration) * (flightSamples.length - 1);
      const from: number = Math.floor(index);
      const fraction: number = index - from;
      const [a, b]: [FlightSample, FlightSample] = [
        flightSamples[from],
        flightSamples[from + 1],
      ];
      const turns: SVGTransformList = art.transform.animVal;
      return {
        x: mix(a.x, b.x, fraction),
        y: mix(a.y, b.y, fraction),
        angle: turns.numberOfItems ? turns.getItem(0).angle * facing : 0,
        scale: 1,
        folded: 0,
        heading: facing,
      };
    };

    const currentFlight = (): FlightPose | undefined => {
      const base = scene.getCTM();
      const current = art.getCTM();
      if (!base || !current) return;
      const matrix = base.inverse().multiply(current);
      return {
        x: matrix.e,
        y: matrix.f,
        angle:
          (Math.atan2(matrix.b * facing, matrix.a * facing) * 180) / Math.PI,
        scale: Math.hypot(matrix.a, matrix.b),
        folded: 0,
        heading: facing,
      };
    };

    const draw = (next: FlightPose): void => {
      if (pose?.folded !== next.folded) {
        flying.style.setProperty('--bird-flight', String(1 - next.folded));
      }
      pose = next;
      const heading =
        (next.heading < 0 ? -1 : 1) * Math.max(0.18, Math.abs(next.heading));
      flying.setAttribute(
        'transform',
        `translate(${next.x} ${next.y}) rotate(${next.angle}) scale(${heading * next.scale} ${next.scale})`,
      );
    };

    const restore = (): void => {
      pose = undefined;
      overlay.setAttribute('visibility', 'hidden');
      overlay.removeAttribute('data-perch-state');
      source.removeAttribute('visibility');
    };

    const animate = (
      duration: number,
      drawFrame: (progress: number) => void,
      onComplete: () => void,
    ): void => {
      const clock = { progress: 0 };
      animation = gsap.to(clock, {
        progress: 1,
        duration,
        ease: 'none',
        onUpdate: () => drawFrame(clock.progress),
        onComplete,
      });
    };

    return {
      land(): void {
        animation?.kill();
        animation = gsap.delayedCall(0.08 + index * 0.45, () => {
          const start = pose ?? currentFlight();
          if (!start) return;
          draw(start);
          source.setAttribute('visibility', 'hidden');
          overlay.setAttribute('visibility', 'visible');
          overlay.dataset.perchState = 'approach';
          const direction = landing.x < start.x ? -1 : 1;
          animate(
            1.48 + index * 0.18,
            (progress) => {
              const t = smooth(progress);
              const arc = Math.sin(Math.PI * t) * (18 + index * 10);
              draw({
                x: mix(start.x, landing.x, t),
                y: mix(start.y, landing.y, t) - arc,
                angle: mix(start.angle, landing.angle, t),
                scale: mix(start.scale, landing.scale, t),
                folded: mix(
                  start.folded,
                  1,
                  gsap.utils.clamp(0, 1, (progress - 0.83) / 0.17),
                ),
                heading:
                  progress < 0.75
                    ? mix(start.heading, direction, Math.min(1, progress / 0.2))
                    : mix(direction, landing.heading, (progress - 0.75) / 0.25),
              });
            },
            () => {
              draw(landing);
              overlay.dataset.perchState = 'landed';
            },
          );
        });
      },
      scatter(): void {
        animation?.kill();
        const start = pose;
        if (!start) return;
        overlay.dataset.perchState = 'departure';
        const escape: FlightPose = {
          x: start.x + facing * (35 + index * 9),
          y: start.y - (24 + index * 15),
          angle: -facing * (19 + index * 9),
          scale: 1,
          folded: 0,
          heading: facing,
        };
        animate(
          0.42 + index * 0.06,
          (progress) => {
            const t = 1 - (1 - progress) ** 2;
            draw({
              x: mix(start.x, escape.x, t),
              y: mix(start.y, escape.y, t),
              angle: mix(start.angle, escape.angle, t),
              scale: mix(start.scale, escape.scale, t),
              folded: start.folded * Math.max(0, 1 - progress * 5),
              heading: mix(
                start.heading,
                escape.heading,
                Math.min(1, progress * 4),
              ),
            });
          },
          () => {
            // Rejoin the moving SVG flight rather than resetting its clock.
            animate(
              0.86 + index * 0.1,
              (progress) => {
                const target = sampleFlight() ?? currentFlight() ?? escape;
                const t = smooth(progress);
                draw({
                  x: mix(escape.x, target.x, t),
                  y: mix(escape.y, target.y, t),
                  angle: mix(escape.angle, target.angle, t),
                  scale: mix(escape.scale, target.scale, t),
                  folded: 0,
                  heading: mix(escape.heading, target.heading, t),
                });
              },
              restore,
            );
          },
        );
      },
      dispose(): void {
        animation?.kill();
        restore();
      },
    };
  });

  return {
    setSeated(seated: boolean): void {
      birds.forEach((bird) => (seated ? bird.land() : bird.scatter()));
    },
    dispose(): void {
      birds.forEach((bird) => bird.dispose());
    },
  };
}
