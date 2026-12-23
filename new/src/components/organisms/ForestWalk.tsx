import { memo, useEffect, useId, useRef } from 'react';
import landscapeUrl from '../../assets/bosroute.svg?no-inline';
import { gsap } from 'gsap/gsap-core';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { createJourneyProgress } from '../../lib/journeyProgress';
import { ForestBirds, PerchingBirds } from './ForestBirds';
import { createOverlookBirdMotion } from '../../lib/overlookBirdMotion';
import { ForestBench, ForestBenchRail, ForestRestBubble } from './ForestBench';
import { ForestBoxer, ForestWalker } from './ForestCompanions';
import { boxerLegs, polygonPath, walkerLegs } from './forestLegPoses';
import { ForestLandmarks } from './ForestLandmarks';

interface ForestAnimal {
  name: string;
  image: string;
  distance: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

const deer: ForestAnimal = {
  name: 'de ree',
  image: 'ree.svg',
  distance: 0.1,
  x: 224,
  y: 378,
  width: 27,
  height: 26,
};
const fox: ForestAnimal = {
  name: 'de vos',
  image: 'vos.svg',
  distance: 0.59,
  x: 209,
  y: 239,
  width: 30,
  height: 20,
};
const owl: ForestAnimal = {
  name: 'de uil',
  image: 'uil.svg',
  distance: 0.75,
  x: 346,
  y: 208.2,
  width: 17,
  height: 24,
};
const rabbit: ForestAnimal = {
  name: 'het konijn',
  image: 'konijn.svg',
  distance: 0.91,
  x: 274,
  y: 177,
  width: 16,
  height: 17,
};
const animalStops: ForestAnimal[] = [
  deer,
  {
    name: 'de egel',
    image: 'egel.svg',
    distance: 0.27,
    x: 322,
    y: 342,
    width: 19,
    height: 13,
  },
  {
    name: 'de eekhoorn',
    image: 'eekhoorn.svg',
    distance: 0.43,
    x: 252,
    y: 313,
    width: 17,
    height: 21,
  },
  fox,
  owl,
  rabbit,
];

const bubbleSides = ['above', 'left', 'right', 'below'] as const;
type BubbleSide = (typeof bubbleSides)[number];
interface BubblePlacement {
  side: BubbleSide;
  offset: number;
}
const encounterRange = 0.072;
const mobileEncounterRange = 0.055;
const horizontalBalloonLayout =
  '(max-width: 699px) and (orientation: landscape), (max-width: 950px) and (max-height: 500px) and (pointer: coarse) and (orientation: landscape)';
const footprintSlots = 6;
const stepsAlongTrail = 80;
const benchApproach = MotionPathPlugin.cacheRawPathMeasurements(
  MotionPathPlugin.getRawPath('M279 137C279 139.8 276.2 142.4 274 142.4'),
);
const seatApproach = MotionPathPlugin.cacheRawPathMeasurements(
  MotionPathPlugin.getRawPath(
    'M274 142.4C276 140.4 275.4 135.2 272.6 134.8C269.8 134.4 267 136.1 264.1 136.5C262 136.8 258.9 137.4 257 137.7',
  ),
);
const benchWalk = 0.92;
const benchPause = 0.34;
const benchPack = 1.42;
const seatWalk = 1.55;
const benchSettle = 0.95;
const packStart = benchWalk + benchPause;
const seatWalkStart = packStart + benchPack + 0.12;
const sitStart = seatWalkStart + seatWalk + benchPause;
const benchDuration = sitStart + benchSettle;
const boxerSeatX = 281;
const packGround = { x: 270.5, y: 139.9 };
const benchScale = 0.53;
const benchEase = gsap.parseEase('sine.inOut');

type GroundPoint = { x: number; y: number };

function reachingTorso(reach: number): GroundPoint {
  const lean = (42 * reach * Math.PI) / 180;
  return {
    x: -3 * Math.cos(lean) + 9 * Math.sin(lean) + 2 * reach,
    y: -12 - 3 * Math.sin(lean) - 9 * Math.cos(lean) + 2 * reach,
  };
}

function plantedStep(
  progress: number,
  steps: number,
  phase: number,
  point: GroundPoint,
  pointAt: (progress: number) => GroundPoint,
): GroundPoint {
  const beat = progress * steps;
  const offset = phase === 1 ? 0 : 1;
  const step = Math.floor((beat - offset) / 2) * 2 + offset;
  const swing = gsap.utils.clamp(0, 1, beat - step);
  const before = pointAt(step <= 1 ? 0 : step / steps);
  const after = pointAt(gsap.utils.clamp(0, 1, (step + 2) / steps));
  const landing = step < 0 ? 0 : benchEase(swing);
  return {
    x: gsap.utils.interpolate(before.x, after.x, landing) - point.x,
    y:
      gsap.utils.interpolate(before.y, after.y, landing) -
      point.y -
      (step < 0 ? 0 : Math.sin(swing * Math.PI) * 0.85),
  };
}

function horizontalTangent(point: {
  x: number;
  y: number;
  angle?: number;
}): number {
  return Math.cos(((point.angle ?? 0) * Math.PI) / 180);
}

function trailFacing(tangent: number, previous: number): number {
  // Keep the last profile through a nearly vertical bend.
  return Math.abs(tangent) < 0.1 ? previous : Math.sign(tangent);
}

function legPose(
  leg: {
    standing: readonly (readonly [number, number])[];
    seated?: readonly (readonly [number, number])[];
    phase: number;
  },
  swing: number,
  bend: number,
  reach: number,
  foot?: GroundPoint,
  hipShift = 0,
): string {
  const stride = swing * leg.phase;
  return polygonPath(
    leg.standing.map(([x, y], index) => {
      const [seatX, seatY] = leg.seated?.[index] ?? [x, y];
      // Move the lower leg; keep the supporting paw or boot at ground level.
      const weight = gsap.utils.clamp(0, 1, (y + 6) / 5);
      return [
        gsap.utils.interpolate(x, seatX, bend) +
          weight * (foot?.x ?? stride * reach) +
          (1 - weight) * hipShift,
        gsap.utils.interpolate(y, seatY, bend) +
          weight * (foot?.y ?? -Math.max(0, stride) * 2) +
          (1 - weight) * hipShift,
      ];
    }),
  );
}
const signposts = [
  { label: 'Over mij', x: 156, y: 369, width: 43 },
  { label: 'Vaardigheden', x: 266, y: 261, width: 57 },
  { label: 'Projecten', x: 151, y: 247, width: 43 },
];

export const ForestWalk = memo(function ForestWalk(): React.JSX.Element {
  const ridgeMask: string = useId();
  const benchRailId: string = useId();
  const benchSeatId: string = useId();
  const birdArtwork: string = useId();
  const scene = useRef<HTMLDivElement>(null);
  const camera = useRef<HTMLDivElement>(null);
  const route = useRef<SVGPathElement>(null);
  const walker = useRef<SVGGElement>(null);
  const figure = useRef<SVGGElement>(null);
  const boxer = useRef<SVGGElement>(null);
  const goToAnimal = useRef<((animal: ForestAnimal) => void) | null>(null);
  const sitOnBench = useRef<(() => void) | null>(null);

  function visitAnimal(animal: ForestAnimal): void {
    goToAnimal.current?.(animal);
  }

  useEffect((): (() => void) | undefined => {
    const viewport: HTMLDivElement | null = scene.current;
    const trigger: Element | null | undefined =
      viewport?.closest('.forest-journey');
    const path: SVGPathElement | null = route.current;
    const landscape: HTMLDivElement | null = camera.current;
    const position: SVGGElement | null = walker.current;
    const body: SVGGElement | null = figure.current;
    const dog = boxer.current;
    if (
      !trigger ||
      !viewport ||
      !path ||
      !landscape ||
      !position ||
      !body ||
      !dog ||
      !window.matchMedia
    )
      return;

    gsap.registerPlugin(MotionPathPlugin);
    const motion: gsap.MatchMedia = gsap.matchMedia();
    motion.add(
      {
        animate: '(prefers-reduced-motion: no-preference)',
        still: '(prefers-reduced-motion: reduce)',
      },
      (context: gsap.Context): (() => void) => {
        const foreground: HTMLElement | null =
          trigger.querySelector('.forest-depth');
        const chapters: NodeListOf<HTMLElement> =
          trigger.querySelectorAll('.journey-bubble');
        const animalFigures = landscape.querySelectorAll('.forest-animal');
        const rawRoute: ReturnType<typeof MotionPathPlugin.getRawPath> =
          MotionPathPlugin.cacheRawPathMeasurements(
            MotionPathPlugin.getRawPath(path),
          );
        const trailLength = path.getTotalLength();
        const trailStart = MotionPathPlugin.getPositionOnPath(
          rawRoute,
          0,
          true,
        );
        const startAngle =
          ('angle' in trailStart ? trailStart.angle : 0) * (Math.PI / 180);
        const dogOnTrail = (distance: number) => {
          const scale = 1 - distance * 0.47;
          const progress = distance - (39 * scale) / trailLength;
          const point = MotionPathPlugin.getPositionOnPath(
            rawRoute,
            Math.max(0, progress),
            true,
          );
          // Extend the start tangent so the boxer already has space at the trailhead.
          const extension = Math.min(0, progress) * trailLength;
          return {
            x: point.x + extension * Math.cos(startAngle),
            y: point.y + extension * Math.sin(startAngle),
            heading: horizontalTangent(point),
            scale,
          };
        };
        const dogAtOverlook = dogOnTrail(1);
        let visibleWidth: number = 500;
        let visibleHeight: number = 460;
        let cover: number = 1;
        let narrowViewport: boolean = false;
        const horizontalBalloonMedia = window.matchMedia(
          horizontalBalloonLayout,
        );
        let mobileBalloons: boolean = false;
        let sideBalloons: boolean = false;
        const controlsClearance: number = 68;
        const trailSamples = Array.from({ length: 61 }, (_, index) =>
          MotionPathPlugin.getPositionOnPath(rawRoute, index / 60),
        );
        let bubbleLayouts: {
          width: number;
          height: number;
          placement: BubblePlacement;
        }[] = [];
        let stageStart: number = 0;
        let scrollPosition: number = window.scrollY;
        let scrollRange: number = 1;
        let cameraTransform: string = '';
        const chapterVisibility = animalStops.map(() => ({
          visible: false,
          fadeUntil: 0,
          tail: NaN,
          tailGap: NaN,
          speaking: false,
          transform: '',
        }));

        const measure: () => void = (): void => {
          const width: number = viewport.clientWidth;
          const height: number = viewport.clientHeight;
          if (!width || !height) return;
          cover = Math.max(width / 500, height / 460);
          narrowViewport = window.innerWidth < 700;
          sideBalloons = Boolean(
            context.conditions?.animate && horizontalBalloonMedia.matches,
          );
          mobileBalloons = Boolean(
            context.conditions?.animate && (narrowViewport || sideBalloons),
          );
          visibleWidth = width / cover;
          visibleHeight = height / cover;
        };

        const cameraFrame = (progress: number) => {
          const point: ReturnType<typeof MotionPathPlugin.getPositionOnPath> =
            MotionPathPlugin.getPositionOnPath(rawRoute, progress, true);
          // Near the overlook the artwork limits the pan. Leave enough room
          // above the walker for the taller contact balloon on short phones.
          const portraitZoom =
            Math.min(visibleHeight * 0.74, 360 / cover) / point.y;
          const zoom: number = mobileBalloons
            ? sideBalloons
              ? 1.08 + progress * 0.5
              : Math.max(1.08 + progress * 0.62, portraitZoom)
            : narrowViewport
              ? 1.16 + progress * 0.9
              : 1.08 + progress * 0.82;
          const left: number = (500 - visibleWidth) / 2;
          const top: number = (460 - visibleHeight) / 2;
          // On narrow screens, pan ahead gently to frame the owl and its tree.
          const owlFocus = narrowViewport
            ? gsap.utils.clamp(
                0,
                1,
                (0.14 - Math.abs(progress - owl.distance)) / 0.07,
              )
            : 0;
          const owlX = gsap.utils.interpolate(
            point.x,
            owl.x - 12,
            owlFocus *
              owlFocus *
              (3 - 2 * owlFocus) *
              (mobileBalloons ? 0.65 : 1),
          );
          const overlook = narrowViewport
            ? gsap.utils.clamp(0, 1, (progress - 0.94) / 0.06)
            : 0;
          const focusX = gsap.utils.interpolate(
            owlX,
            272,
            overlook * overlook * (3 - 2 * overlook),
          );
          const x: number = gsap.utils.clamp(
            left + visibleWidth - 500 * zoom,
            left,
            left +
              visibleWidth *
                (sideBalloons ? 0.72 : narrowViewport ? 0.54 : 0.62) -
              focusX * zoom,
          );
          const y: number = gsap.utils.clamp(
            top + visibleHeight - 460 * zoom,
            top,
            top +
              visibleHeight *
                (mobileBalloons && !sideBalloons
                  ? 0.81
                  : narrowViewport && visibleHeight * cover > 450
                    ? 0.8
                    : 0.73) -
              point.y * zoom,
          );
          return {
            point,
            x,
            y,
            zoom,
            scale: zoom * cover,
            project: (worldX: number, worldY: number) => ({
              x: (x - left + worldX * zoom) * cover,
              y: (y - top + worldY * zoom) * cover,
            }),
          };
        };

        const bubblePosition = (
          animal: ForestAnimal,
          origin: { width: number; height: number },
          { side, offset }: BubblePlacement,
          frame: ReturnType<typeof cameraFrame>,
          stageOffset = 0,
          keepInView = 1,
        ) => {
          const anchor = frame.project(animal.x, animal.y - animal.height / 2);
          const sideBySide = side === 'left' || side === 'right';
          const gapX = (animal.width * frame.scale) / 2 + 16;
          const gapY = (animal.height * frame.scale) / 2 + 16 + offset;
          const desiredX = sideBySide
            ? anchor.x + (side === 'left' ? -gapX - origin.width : gapX)
            : anchor.x - origin.width / 2;
          const desiredY = sideBySide
            ? anchor.y - origin.height / 2 + offset
            : anchor.y + (side === 'above' ? -gapY - origin.height : gapY);
          const width = visibleWidth * cover;
          const height = visibleHeight * cover;
          const bottom = Math.max(
            12,
            height - stageOffset - origin.height - 12,
          );
          // Leave the compass its own space at the top of the viewport.
          const viewportX = gsap.utils.clamp(
            12,
            Math.max(12, width - origin.width - 12),
            desiredX,
          );
          const viewportY = gsap.utils.clamp(
            Math.min(controlsClearance, bottom),
            bottom,
            desiredY,
          );
          const x = gsap.utils.interpolate(desiredX, viewportX, keepInView);
          const y = gsap.utils.interpolate(desiredY, viewportY, keepInView);
          const tailLength = sideBySide ? origin.height : origin.width;
          const tail = gsap.utils.clamp(
            12,
            tailLength - 12,
            sideBySide ? anchor.y - y : anchor.x - x,
          );
          return {
            x,
            y,
            tail,
            tailGap: Math.max(
              4,
              {
                left:
                  anchor.x -
                  (animal.width * frame.scale) / 2 -
                  x -
                  origin.width,
                right: x - anchor.x - (animal.width * frame.scale) / 2,
                above:
                  anchor.y -
                  (animal.height * frame.scale) / 2 -
                  y -
                  origin.height,
                below: y - anchor.y - (animal.height * frame.scale) / 2,
              }[side],
            ),
            shift: Math.abs(x - desiredX) + Math.abs(y - desiredY),
          };
        };

        const chooseBubbleSide = (
          animal: ForestAnimal,
          origin: { width: number; height: number },
        ): BubblePlacement => {
          // Choose once per layout, using the whole encounter rather than the
          // current walker position, so the bubble never flips during a visit.
          const start = animal === deer ? 0 : animal.distance - encounterRange;
          const end = animal.distance + encounterRange;
          const frames = Array.from({ length: 7 }, (_, index) => {
            const distance = gsap.utils.interpolate(start, end, index / 6);
            const frame = cameraFrame(distance);
            const companion = dogOnTrail(distance);
            const obstacles = [
              ...trailSamples.map(({ x, y }) => ({
                point: frame.project(x, y),
                width: 5,
                height: 5,
                weight: 3,
              })),
              ...animalStops.map((stop) => ({
                point: frame.project(stop.x, stop.y - stop.height / 2),
                width: (stop.width * frame.scale) / 2,
                height: (stop.height * frame.scale) / 2,
                weight: stop === animal ? 2000 : 120,
              })),
              ...signposts.map(({ x, y, width }) => ({
                point: frame.project(x + width / 2, y + 5.5),
                width: (width * frame.scale) / 2,
                height: 6 * frame.scale,
                weight: 200,
              })),
              {
                point: frame.project(
                  frame.point.x,
                  frame.point.y - 14 * (1 - animal.distance * 0.47),
                ),
                width: 14 * companion.scale * frame.scale,
                height: 17 * companion.scale * frame.scale,
                weight: 250,
              },
              {
                point: frame.project(
                  companion.x,
                  companion.y - 8 * companion.scale,
                ),
                width: 14 * companion.scale * frame.scale,
                height: 9 * companion.scale * frame.scale,
                weight: 250,
              },
            ];
            if (animal === fox || animal === rabbit) {
              const isFox = animal === fox;
              obstacles.push({
                point: isFox
                  ? frame.project(183, 238)
                  : frame.project(254, 134),
                width: (isFox ? 14 : 12) * frame.scale,
                height: (isFox ? 12 : 7) * frame.scale,
                weight: 360,
              });
            }
            return { frame, obstacles };
          });
          const score = (placement: BubblePlacement, limit: number): number => {
            let total = 0;
            for (const { frame, obstacles } of frames) {
              const box = bubblePosition(animal, origin, placement, frame);
              const right = box.x + origin.width;
              const bottom = box.y + origin.height;
              const penalty = obstacles.reduce(
                (sum, { point, width, height, weight }) =>
                  point.x >= box.x - width &&
                  point.x <= right + width &&
                  point.y >= box.y - height &&
                  point.y <= bottom + height
                    ? sum + weight
                    : sum,
                0,
              );
              total += Math.abs(placement.offset) / 2 + box.shift + penalty;
              // Every remaining term is non-negative. This choice cannot win.
              if (total >= limit) break;
            }
            return total;
          };
          const placements = bubbleSides.flatMap((side) =>
            (side === 'above' || side === 'below'
              ? [0, 40, 80]
              : [0, -50, 50]
            ).map((offset) => ({ side, offset })),
          );
          let best = placements[0];
          let bestScore = Infinity;
          for (const placement of placements) {
            const candidateScore = score(placement, bestScore);
            if (candidateScore < bestScore) {
              best = placement;
              bestScore = candidateScore;
            }
          }
          return best;
        };

        const frameCamera = (progress: number) => {
          const frame = cameraFrame(progress);
          const transform = `translate3d(calc(-50% + ${frame.x * cover}px), calc(-50% + ${frame.y * cover}px), 0) scale(${frame.zoom})`;
          if (cameraTransform !== transform) {
            cameraTransform = transform;
            landscape.style.transform = transform;
          }
          if (context.conditions?.animate) {
            const stageOffset = Math.max(0, stageStart - scrollPosition);
            const now = performance.now();
            chapters.forEach((chapter, index) => {
              const origin = bubbleLayouts[index];
              const animal = animalStops[index];
              const state = chapterVisibility[index];
              // A fading bubble follows its animal offscreen instead of
              // getting pinned to a viewport edge during a fast scroll.
              const separation =
                animal === deer
                  ? Math.max(0, progress - animal.distance)
                  : Math.abs(progress - animal.distance);
              const range =
                (mobileBalloons ? mobileEncounterRange : encounterRange) +
                (state.visible ? 0.004 : 0);
              const visible = separation <= range;
              if (state.visible !== visible) {
                state.visible = visible;
                state.fadeUntil = visible ? 0 : now + 460;
                chapter.toggleAttribute('data-near-animal', visible);
              }
              const speaking = mobileBalloons && visible;
              if (state.speaking !== speaking) {
                state.speaking = speaking;
                animalFigures[index]?.toggleAttribute(
                  'data-speaking',
                  speaking,
                );
              }
              if (mobileBalloons) {
                if (state.transform) {
                  state.transform = '';
                  chapter.style.removeProperty('transform');
                }
                return;
              }
              if (!origin) return;
              // Keep the 420 ms CSS exit transition anchored to its animal,
              // but stop touching a chapter once it can no longer be seen.
              if (!visible && state.fadeUntil <= now) return;
              const keepInView = gsap.utils.clamp(
                0,
                1,
                1 - (separation - encounterRange - 0.004) / 0.06,
              );
              const { x, y, tail, tailGap } = bubblePosition(
                animal,
                origin,
                origin.placement,
                frame,
                stageOffset,
                keepInView,
              );
              const tailOffset = Math.round(tail * 4) / 4;
              const tailLength = Math.round(tailGap * 4) / 4;
              if (state.tail !== tailOffset) {
                state.tail = tailOffset;
                chapter.style.setProperty('--bubble-tail', `${tailOffset}px`);
              }
              if (state.tailGap !== tailLength) {
                state.tailGap = tailLength;
                chapter.style.setProperty(
                  '--bubble-tail-length',
                  `${tailLength}px`,
                );
              }
              const position = `translate3d(${x}px, ${y}px, 0)`;
              if (state.transform !== position) {
                state.transform = position;
                chapter.style.transform = position;
              }
            });
          }
          return frame.point;
        };

        const limbs = Array.from(
          body.querySelectorAll<SVGElement>('[data-step]'),
          (element) => {
            return {
              element,
              pivot: element.dataset.step === 'forward' ? '-3 -21' : '2 -21',
              direction: element.dataset.step === 'forward' ? 1 : -1,
            };
          },
        );
        const legs = Array.from(
          body.querySelectorAll<SVGPathElement>('[data-seat-leg]'),
        );
        const torso = body.querySelector('[data-seat-torso]');
        const pack = body.querySelector('[data-pack-volume]');
        const packItems = Array.from(
          body.querySelectorAll<SVGGElement>('[data-pack-item]'),
          (element) => ({
            element,
            start: Number(element.dataset.packItem),
            opacity: 0,
          }),
        );
        const renderPack = (distance: number): void => {
          pack?.setAttribute(
            'transform',
            `translate(-6 0) scale(${1 + distance * 0.24} 1) translate(6 0)`,
          );
          packItems.forEach((item) => {
            const opacity = gsap.utils.clamp(
              0,
              1,
              (distance - item.start) / 0.09,
            );
            if (opacity === item.opacity) return;
            item.opacity = opacity;
            item.element.setAttribute('opacity', String(opacity));
          });
        };
        const dogFacing = dog.querySelector('[data-boxer-facing]');
        const dogTorso = dog.querySelector('[data-boxer-torso]');
        const dogLegs = Array.from(
          dog.querySelectorAll<SVGPathElement>('[data-boxer-leg]'),
          (element) => ({
            element,
            pose: boxerLegs[Number(element.dataset.boxerLeg)],
            outline: '',
          }),
        );
        let dogBend: number | undefined;
        const renderDog = (
          { x, y, heading, scale }: ReturnType<typeof dogOnTrail>,
          facing: number,
          swing: number,
          bend = 0,
          footAt?: (phase: number) => GroundPoint,
        ): void => {
          dog.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
          // Narrow the silhouette a little when the path points into the scene.
          dogFacing?.setAttribute(
            'transform',
            `scale(${facing * (0.25 + 0.75 * Math.abs(heading))} 1)`,
          );
          if (bend !== dogBend) {
            dogBend = bend;
            dogTorso?.setAttribute('transform', `rotate(${-23 * bend} 4 -10)`);
          }
          dogLegs.forEach((leg) => {
            const outline = legPose(
              leg.pose,
              swing,
              bend,
              2.8,
              footAt?.(leg.pose.phase),
            );
            if (outline === leg.outline) return;
            leg.outline = outline;
            leg.element.setAttribute('d', outline);
          });
        };
        let travelDirection = 1;
        let travelExtreme: number | undefined;
        let walkerFacing = 1;
        let boxerFacing = 1;
        const renderTrailFacing = (
          distance: number,
          swing = 0,
          point = MotionPathPlugin.getPositionOnPath(rawRoute, distance, true),
        ): void => {
          travelExtreme ??= distance;
          const movement = (distance - travelExtreme) * travelDirection;
          // A reversal must move a small distance along the trail. Accumulate
          // subpixel scroll steps from the latest point in the old direction.
          if (movement * trailLength < -0.5) {
            travelDirection *= -1;
            walkerFacing *= -1;
            boxerFacing *= -1;
            travelExtreme = distance;
          } else if (movement > 0) {
            travelExtreme = distance;
          }
          const companion = dogOnTrail(distance);
          walkerFacing = trailFacing(
            horizontalTangent(point) * travelDirection,
            walkerFacing,
          );
          boxerFacing = trailFacing(
            companion.heading * travelDirection,
            boxerFacing,
          );
          const scale = 1 - distance * 0.47;
          body.setAttribute(
            'transform',
            `scale(${walkerFacing * scale} ${scale})`,
          );
          renderPack(distance);
          renderDog(companion, boxerFacing, swing);
        };
        const restBubble = landscape.querySelector('.forest-rest-bubble');
        const overlookBirds = context.conditions?.animate
          ? createOverlookBirdMotion(landscape)
          : undefined;
        const setRestMessage = (seated: boolean): void => {
          if (restBubble?.hasAttribute('data-seated') === seated) return;
          restBubble?.toggleAttribute('data-seated', seated);
          restBubble?.setAttribute('aria-hidden', String(!seated));
          overlookBirds?.setSeated(seated);
        };
        const compass =
          trigger.querySelector<HTMLAnchorElement>('.trail-compass');
        const isCompassActivation = (event: MouseEvent): boolean =>
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.altKey &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.shiftKey;
        let lastSwing: number | undefined;
        let lastBend = 0;
        const wornPack = body.querySelectorAll('[data-pack-worn]');
        const pivotPack = body.querySelector('[data-pack-pivot]');
        const detachedPack = body.querySelector('[data-pack-detached]');
        const packShadow = body.querySelector('[data-pack-shadow]');
        const reachArm = body.querySelector('[data-pack-reach]');
        const reachingSleeve = body.querySelectorAll('[data-pack-sleeve]');
        const packHand = body.querySelector('[data-pack-hand]');
        const swingArm = body.querySelector('[data-step="forward"]');
        const trailHead = body.querySelector('[data-trail-head]');
        const overlookHead = body.querySelector('[data-overlook-head]');
        const walkerShadow = body.querySelector('[data-walker-shadow]');
        const boxerHead = dog.querySelector('[data-boxer-head]');
        const frontBenchRail: SVGUseElement | null = landscape.querySelector(
          '[data-front-bench-rail]',
        );
        const frontBenchSeat: SVGUseElement | null = landscape.querySelector(
          '[data-front-bench-seat]',
        );
        let lastPackPhase: number | undefined;
        const renderBenchPack = (
          phase: number,
          point: GroundPoint,
          facing: number,
        ): number => {
          if (phase === 0 && lastPackPhase === 0) return 0;
          lastPackPhase = phase;
          const transfer = benchEase(
            gsap.utils.clamp(0, 1, (phase - 0.16) / 0.68),
          );
          const reach = benchEase(
            Math.min(1, phase / 0.16, (1 - phase) / 0.16),
          );
          const lift = Math.sin(Math.PI * transfer);
          // Once down, the bag keeps a fixed world position while the walker
          // takes the remaining steps to the seat or turns to retrieve it.
          const x = ((packGround.x - point.x) / benchScale + 10) * transfer;
          const y =
            ((packGround.y - point.y) / benchScale + 8) * transfer - 5 * lift;
          const hasLeftShoulder = transfer > 0;
          wornPack.forEach((element) =>
            element.setAttribute(
              'visibility',
              hasLeftShoulder ? 'hidden' : 'visible',
            ),
          );
          detachedPack?.setAttribute(
            'visibility',
            hasLeftShoulder ? 'visible' : 'hidden',
          );
          detachedPack?.setAttribute(
            'transform',
            `scale(${facing} 1) translate(${x} ${y}) rotate(${12 * lift} -9 -24)`,
          );
          packShadow?.setAttribute(
            'opacity',
            String(0.26 * Math.pow(transfer, 6)),
          );
          reachArm?.setAttribute('opacity', String(reach));
          swingArm?.setAttribute('opacity', String(1 - reach));

          // Reach for the top of the pack before lifting it, then draw the
          // empty hand back after the pack has reached the ground.
          const handX = gsap.utils.interpolate(4, x - 9, reach);
          const handY = gsap.utils.interpolate(-13, y - 24, reach);
          const lean = -0.5 * reach * transfer;
          const shoulder = reachingTorso(lean);
          const shoulderX = shoulder.x;
          const shoulderY = shoulder.y;
          const elbowX = (shoulderX + handX) / 2 - 2;
          const elbowY = (shoulderY + handY) / 2 + 3;
          reachingSleeve.forEach((sleeve) =>
            sleeve.setAttribute(
              'd',
              `M${shoulderX} ${shoulderY}L${elbowX} ${elbowY}L${handX} ${handY}`,
            ),
          );
          packHand?.setAttribute('cx', String(handX));
          packHand?.setAttribute('cy', String(handY));
          return lean;
        };
        const swingLimbs = (
          swing: number,
          bend = 0,
          footAt?: (phase: number) => GroundPoint,
          reach = 0,
        ): void => {
          if (!footAt && lastSwing === swing && lastBend === bend) return;
          lastSwing = footAt ? undefined : swing;
          lastBend = bend;
          limbs.forEach(({ element, pivot, direction }) => {
            element.setAttribute(
              'transform',
              `rotate(${(16 * swing - 11 * bend) * direction} ${pivot})`,
            );
          });
          const lean = 13 * Math.sin(bend * Math.PI) - 4 * bend + 42 * reach;
          torso?.setAttribute(
            'transform',
            `translate(${-1.15 * bend + 2 * reach} ${5.1 * bend + 2 * reach}) rotate(${lean} 0 -12)`,
          );
          legs.forEach((leg, index) => {
            const pose = walkerLegs[index];
            leg.setAttribute(
              'd',
              legPose(pose, swing, bend, 4, footAt?.(pose.phase), 2 * reach),
            );
          });
        };
        let previousRestTime = 0;
        let benchDirection = 1;
        let packProfile = 1;
        const benchPointAt = (progress: number) =>
          MotionPathPlugin.getPositionOnPath(benchApproach, progress, true);
        const seatPointAt = (progress: number) =>
          MotionPathPlugin.getPositionOnPath(seatApproach, progress, true);
        const boxerPointAt = (progress: number): GroundPoint => ({
          x: gsap.utils.interpolate(dogAtOverlook.x, boxerSeatX, progress),
          y: gsap.utils.interpolate(dogAtOverlook.y, 141.5, progress),
        });
        const renderRest = (time: number): void => {
          const delta = Math.abs(time - previousRestTime);
          if (time !== previousRestTime) {
            benchDirection = Math.sign(time - previousRestTime);
            previousRestTime = time;
          }
          if (time === 0 && benchDirection < 0) {
            travelDirection = -1;
            travelExtreme = 1;
            renderTrailFacing(1);
          }
          const strideTime = gsap.utils.clamp(0, 1, time / benchWalk);
          const walk = benchEase(strideTime);
          const sit = gsap.utils.clamp(0, 1, (time - sitStart) / benchSettle);
          const bend = benchEase(sit);
          const packPhase = gsap.utils.clamp(
            0,
            1,
            (time - packStart) / benchPack,
          );
          trailHead?.setAttribute('opacity', String(1 - bend));
          overlookHead?.setAttribute('opacity', String(bend));
          walkerShadow?.setAttribute('transform', `translate(${6 * bend} 0)`);
          const atSeatApproach = time >= seatWalkStart;
          const pointAt = atSeatApproach ? seatPointAt : benchPointAt;
          const progress = atSeatApproach
            ? benchEase(
                gsap.utils.clamp(0, 1, (time - seatWalkStart) / seatWalk),
              )
            : walk;
          const point = pointAt(progress);
          // Change depth while he rounds the right end, before his silhouette
          // reaches the bench. Use the same rule when the approach reverses.
          const behindBench: number = atSeatApproach
            ? gsap.utils.clamp(0, 1, (270 - point.x) / 3)
            : 0;
          frontBenchSeat?.setAttribute('opacity', String(behindBench));
          frontBenchRail?.setAttribute('opacity', String(behindBench));
          position.setAttribute(
            'transform',
            `translate(${point.x} ${point.y})`,
          );
          const approachFacing = trailFacing(
            horizontalTangent(point) * benchDirection,
            walkerFacing,
          );
          // Pivot on planted feet during the pause, at full profile width.
          const walkingToSeat =
            atSeatApproach && time < sitStart - benchPause / 2;
          const handlingPack =
            time >= benchWalk + benchPause / 2 && !atSeatApproach;
          const facing =
            time === 0
              ? walkerFacing
              : handlingPack || (atSeatApproach && !walkingToSeat)
                ? 1
                : approachFacing;
          const scale = benchScale;
          const reach = renderBenchPack(packPhase, point, facing);
          body.setAttribute('transform', `scale(${scale * facing} ${scale})`);
          // During a pivot the worn pack crosses behind the shoulders rather
          // than teleporting to the mirrored side of the silhouette.
          packProfile =
            time === 0 || time >= packStart
              ? facing
              : packProfile +
                gsap.utils.clamp(-delta * 12, delta * 12, facing - packProfile);
          pivotPack?.setAttribute(
            'transform',
            `translate(${10 * (1 - packProfile / facing)} 0)`,
          );
          swingLimbs(
            -Math.sin(progress * (atSeatApproach ? 6 : 4) * Math.PI) *
              Math.sin(progress * Math.PI),
            bend,
            (phase) => {
              const foot = plantedStep(
                progress,
                atSeatApproach ? 6 : 4,
                phase,
                point,
                pointAt,
              );
              return { x: foot.x / (scale * facing), y: foot.y / scale };
            },
            reach,
          );
          const dogPoint = boxerPointAt(walk);
          const dogFacing =
            time === 0
              ? boxerFacing
              : time >= benchWalk + benchPause / 2
                ? 1
                : -benchDirection;
          boxerHead?.setAttribute('transform', `rotate(${-31 * bend} 4 -14)`);
          const dogHeading = gsap.utils.interpolate(
            Math.abs(dogAtOverlook.heading),
            1,
            walk,
          );
          const dogWidth = 0.25 + 0.75 * dogHeading;
          renderDog(
            {
              x: dogPoint.x,
              y: dogPoint.y,
              heading: dogHeading,
              scale: dogAtOverlook.scale,
            },
            dogFacing,
            0,
            benchEase(gsap.utils.clamp(0, 1, (sit - 0.12) / 0.88)),
            (phase) => {
              const paw = plantedStep(walk, 6, phase, dogPoint, boxerPointAt);
              return {
                x: paw.x / (dogAtOverlook.scale * dogWidth * dogFacing),
                y: paw.y / dogAtOverlook.scale,
              };
            },
          );
        };

        if (!context.conditions?.animate) {
          measure();
          frameCamera(0);
          renderTrailFacing(0);
          let stillDistance: number = 0;
          let seatedScroll: number | undefined;
          const leaveSeat = (): void => {
            if (seatedScroll === undefined) return;
            seatedScroll = undefined;
            setRestMessage(false);
            renderRest(0);
          };
          const leaveOnScroll = (): void => {
            if (
              seatedScroll !== undefined &&
              Math.abs(seatedScroll - window.scrollY) > 2
            )
              leaveSeat();
          };
          const resize: () => void = (): void => {
            measure();
            frameCamera(stillDistance);
          };
          goToAnimal.current = (animal: ForestAnimal): void => {
            leaveSeat();
            stillDistance = animal.distance;
            const point: ReturnType<typeof frameCamera> =
              frameCamera(stillDistance);
            renderTrailFacing(stillDistance);
            position.setAttribute(
              'transform',
              `translate(${point.x} ${point.y})`,
            );
            const chapter: HTMLElement | undefined =
              chapters[
                animalStops.findIndex(
                  (stop: ForestAnimal): boolean => stop === animal,
                )
              ];
            (chapter ?? trigger).scrollIntoView({
              behavior: 'instant',
              block: 'start',
            });
          };
          sitOnBench.current = (): void => {
            stillDistance = 1;
            frameCamera(1);
            window.scrollTo({
              top: Math.round(
                viewport.getBoundingClientRect().top + window.scrollY,
              ),
              behavior: 'instant',
            });
            seatedScroll = window.scrollY;
            renderPack(1);
            renderRest(benchDuration);
            setRestMessage(true);
          };
          window.addEventListener('resize', resize);
          window.addEventListener('scroll', leaveOnScroll, { passive: true });
          const leaveForCompass = (event: MouseEvent): void => {
            if (isCompassActivation(event)) leaveSeat();
          };
          compass?.addEventListener('click', leaveForCompass);
          return (): void => {
            goToAnimal.current = null;
            sitOnBench.current = null;
            window.removeEventListener('resize', resize);
            window.removeEventListener('scroll', leaveOnScroll);
            compass?.removeEventListener('click', leaveForCompass);
            setRestMessage(false);
            renderRest(0);
            renderTrailFacing(0);
            body.removeAttribute('transform');
            landscape.style.removeProperty('transform');
            position.setAttribute('transform', 'translate(194 418)');
          };
        }
        const distances: number[] = [
          0,
          ...animalStops.map((animal) => animal.distance),
          1,
        ];
        const journey = createJourneyProgress(
          [0, ...animalStops.map((_, index) => 0.09 + index * 0.155), 1],
          distances,
        );
        let visit:
          | {
              distance: number;
              from: number;
              start: number;
              duration: number;
            }
          | undefined;
        const flights = Array.from(
          landscape.querySelectorAll<SVGGElement>('[data-fade-end]'),
          (element) => ({
            element,
            end: Number(element.dataset.fadeEnd),
            opacity: 1,
          }),
        );
        const footprints = Array.from(
          landscape.querySelectorAll<SVGEllipseElement>('.forest-footprint'),
          (element) => ({ element, fade: undefined as Animation | undefined }),
        );
        let lastStep: number | undefined;
        let nextFootprint = 0;
        const leaveFootprint = (distance: number): void => {
          const step = Math.floor(distance * stepsAlongTrail);
          const previousStep = lastStep;
          lastStep = step;
          if (
            previousStep === undefined ||
            step === previousStep ||
            step < 1 ||
            distance > 0.96
          )
            return;

          const at = MotionPathPlugin.getPositionOnPath(
            rawRoute,
            step / stepsAlongTrail,
            true,
          );
          const mark = footprints[nextFootprint];
          nextFootprint = (nextFootprint + 1) % footprints.length;
          const angle = 'angle' in at ? at.angle : 0;
          const direction = step > previousStep ? angle : angle + 180;
          const side = step % 2 === 0 ? 1 : -1;
          mark.element.setAttribute(
            'transform',
            `translate(${at.x} ${at.y}) rotate(${direction}) scale(${1 - distance * 0.47}) translate(0 ${side * 2.2})`,
          );
          if (!mark.fade) {
            mark.fade = new Animation(
              new KeyframeEffect(
                mark.element,
                [{ opacity: 0.32 }, { opacity: 0 }],
                {
                  duration: 1500,
                  easing: 'ease-out',
                },
              ),
              document.timeline,
            );
            mark.fade.onfinish = (): void => {
              mark.element.removeAttribute('data-active');
            };
          }
          mark.element.setAttribute('data-active', '');
          mark.fade.currentTime = 0;
          mark.fade.play();
        };
        const renderWalk: (distance: number) => void = (
          distance: number,
        ): void => {
          swingLimbs(Math.sin(distance * 12 * Math.PI));
          if (foreground) {
            foreground.style.transform = `translate3d(0, ${distance * 28}%, 0) scale(${1 + distance * 1.1})`;
          }
          const positionOnTrail: ReturnType<typeof frameCamera> =
            frameCamera(distance);
          renderTrailFacing(
            distance,
            Math.sin(distance * 20 * Math.PI),
            positionOnTrail,
          );
          position.setAttribute(
            'transform',
            `translate(${positionOnTrail.x} ${positionOnTrail.y})`,
          );
          leaveFootprint(distance);
          flights.forEach((flight) => {
            const opacity: number = gsap.utils.clamp(
              0,
              1,
              (flight.end - distance) * 9,
            );
            if (opacity === flight.opacity) return;
            flight.element.style.opacity = String(opacity);
            flight.opacity = opacity;
          });
        };
        let frame: number = 0;
        let lastFrame: number = 0;
        const automaticSpeed: number = 0.18; // Fraction of the route per second.
        let displayedDistance: number | undefined;
        let targetDistance: number = 0;
        let needsRefresh: boolean = true;
        let layoutDirty: boolean = true;
        let bubblesDirty: boolean = true;
        let scrollDirty: boolean = false;
        let nativeScrollUntil: number = 0;
        let expectedScroll: number | undefined;
        let keyboardTarget: number | undefined;
        let restIntent = false;
        let restTime = 0;
        let compassPending = false;
        const easeVisit: (time: number) => number =
          gsap.parseEase('sine.inOut');
        // The browser may round the final scroll position down by a pixel.
        const reachedTrailEnd = (scrollY: number): boolean =>
          scrollY >= scrollRange - 1;
        const distanceFromScroll = (scrollY: number): number =>
          reachedTrailEnd(scrollY)
            ? 1
            : journey.distanceAt(gsap.utils.clamp(0, 1, scrollY / scrollRange));

        const cancelAutomaticScroll = (): void => {
          // A wheel or key at the bottom may not actually move the page.
          // Once at the bench, let the scroll position decide when to stand.
          if (!visit && keyboardTarget === undefined && !compassPending) return;
          visit = undefined;
          keyboardTarget = undefined;
          compassPending = false;
          restIntent = false;
          setRestMessage(false);
          expectedScroll = undefined;
          needsRefresh = true;
          queueScroll();
        };

        const resumeNativeScroll = (): void => {
          cancelAutomaticScroll();
          // A completed guided move can still own the last scroll position.
          // Let even the next single-pixel wheel or touchpad step take over.
          if (expectedScroll !== undefined) {
            expectedScroll = undefined;
            queueScroll();
          }
        };

        const updateScrollPosition = (top: number): void => {
          if (
            Math.max(0, stageStart - top) !==
            Math.max(0, stageStart - scrollPosition)
          ) {
            needsRefresh = true;
          }
          scrollPosition = top;
        };
        const moveScroll = (top: number): void => {
          if (top !== expectedScroll) {
            expectedScroll = top;
            window.scrollTo({ top, behavior: 'instant' });
          }
          updateScrollPosition(top);
        };

        // Both manual and automated scrolling feed the same frame loop.
        const drawFrame: FrameRequestCallback = (time: number): void => {
          frame = 0;
          if (layoutDirty) {
            layoutDirty = false;
            refreshLayout();
          }
          // Momentum can update the compositor between delivered scroll events.
          // Sample the browser position on every active frame, without easing it.
          if (scrollDirty || time < nativeScrollUntil) {
            scrollDirty = false;
            const scrollY: number = window.scrollY;
            updateScrollPosition(scrollY);
            const atEnd = reachedTrailEnd(scrollY);
            if (
              expectedScroll !== undefined &&
              Math.abs(scrollY - expectedScroll) > 1 &&
              (visit ||
                keyboardTarget !== undefined ||
                compassPending ||
                !restIntent ||
                !atEnd)
            ) {
              visit = undefined;
              keyboardTarget = undefined;
              compassPending = false;
              restIntent = false;
              setRestMessage(false);
              expectedScroll = undefined;
              needsRefresh = true;
            }
            if (
              !visit &&
              keyboardTarget === undefined &&
              expectedScroll === undefined
            ) {
              // Native input already includes any momentum from the browser.
              // Render that exact position without adding a second animation.
              targetDistance = distanceFromScroll(scrollY);
              restIntent = atEnd;
              if (!restIntent) {
                setRestMessage(false);
                if (restTime > 0) {
                  // Native scroll has already moved the page. Reset the pose
                  // and draw the route position in this same frame.
                  restTime = 0;
                  renderRest(0);
                  needsRefresh = true;
                }
              }
            }
          }
          const elapsed: number = gsap.utils.clamp(0, 50, time - lastFrame);
          if (
            restTime > 0 ||
            (restIntent && !visit && displayedDistance === 1)
          ) {
            lastFrame = time;
            const step = elapsed / 1000;
            restTime = restIntent
              ? Math.min(benchDuration, restTime + step)
              : Math.max(0, restTime - step);
            // Guided departures finish standing up before moving the page.
            if (needsRefresh) frameCamera(1);
            renderRest(restTime);
            setRestMessage(restTime === benchDuration && restIntent);
            needsRefresh = restTime === 0;
            if (restTime === 0 && compassPending) {
              compassPending = false;
              expectedScroll = undefined;
              // Keep the link's normal hash navigation, focus and smooth scroll.
              compass?.click();
              return;
            }
            if (!restIntent || restTime < benchDuration)
              frame = window.requestAnimationFrame(drawFrame);
            return;
          }
          if (visit) {
            const fraction: number = gsap.utils.clamp(
              0,
              1,
              (time - visit.start) / visit.duration,
            );
            targetDistance =
              fraction === 1
                ? visit.distance
                : gsap.utils.interpolate(
                    visit.from,
                    visit.distance,
                    easeVisit(fraction),
                  );
            const top: number =
              scrollRange * journey.progressAt(targetDistance);
            moveScroll(Math.round(top));
            if (fraction === 1) {
              visit = undefined;
              needsRefresh = true;
            }
          } else if (keyboardTarget !== undefined) {
            const remaining: number = keyboardTarget - scrollPosition;
            // Limit large jumps, but ease into the destination. Repeated keys
            // extend the target without restarting the motion.
            const speedLimit: number = window.innerHeight * 0.006 * elapsed;
            const step: number = Math.min(
              Math.abs(remaining),
              Math.max(
                1,
                Math.min(
                  speedLimit,
                  Math.abs(remaining) * (1 - Math.exp(-elapsed / 85)),
                ),
              ),
            );
            const top: number = Math.round(
              scrollPosition + Math.sign(remaining) * step,
            );
            moveScroll(top);
            targetDistance = distanceFromScroll(top);
            if (top === keyboardTarget) {
              keyboardTarget = undefined;
              restIntent = reachedTrailEnd(top);
            }
          }
          lastFrame = time;
          if (targetDistance !== displayedDistance || needsRefresh) {
            displayedDistance = targetDistance;
            needsRefresh = false;
            renderWalk(targetDistance);
          }
          if (
            visit ||
            keyboardTarget !== undefined ||
            restIntent ||
            time < nativeScrollUntil
          )
            frame = window.requestAnimationFrame(drawFrame);
        };

        const queueFrame: () => void = (): void => {
          if (frame) return;
          lastFrame = performance.now();
          frame = window.requestAnimationFrame(drawFrame);
        };

        const queueScroll: () => void = (): void => {
          scrollDirty = true;
          if (expectedScroll === undefined) {
            nativeScrollUntil = performance.now() + 100;
          }
          queueFrame();
        };

        const refreshLayout = (): void => {
          const previousWidth: number = visibleWidth;
          const previousHeight: number = visibleHeight;
          const previousCover: number = cover;
          const previousMobileBalloons = mobileBalloons;
          measure();
          const cameraChanged: boolean =
            visibleWidth !== previousWidth ||
            visibleHeight !== previousHeight ||
            cover !== previousCover ||
            mobileBalloons !== previousMobileBalloons;
          if (!visit && keyboardTarget === undefined && !restIntent)
            expectedScroll = undefined;
          const scrollY: number = window.scrollY;
          const bounds = trigger.getBoundingClientRect();
          stageStart = bounds.top + scrollY;
          const journeyEnd = bounds.bottom + scrollY;
          scrollRange = Math.max(1, journeyEnd - window.innerHeight);
          if (!mobileBalloons && (cameraChanged || bubblesDirty)) {
            bubblesDirty = false;
            // The runway alone can resize when mobile browser controls move.
            // Only read and score the balloons if their geometry can change.
            const sizes = Array.from(chapters, (chapter) => ({
              width: chapter.offsetWidth,
              height: chapter.offsetHeight,
            }));
            bubbleLayouts = sizes.map((size, index) => {
              const previous = bubbleLayouts[index];
              if (
                !cameraChanged &&
                previous?.width === size.width &&
                previous.height === size.height
              ) {
                return previous;
              }
              const placement = chooseBubbleSide(animalStops[index], size);
              chapters[index].dataset.bubbleSide = placement.side;
              return { ...size, placement };
            });
          }
          needsRefresh = true;
          scrollDirty = true;
        };
        const queueLayout = (): void => {
          layoutDirty = true;
          queueFrame();
        };
        const scrollWithKey = (event: KeyboardEvent): void => {
          if (
            event.defaultPrevented ||
            event.isComposing ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            (event.shiftKey && event.key !== ' ')
          )
            return;
          const target: EventTarget | null = event.target;
          if (
            target instanceof Element &&
            (target.closest(
              'dialog[open], input, textarea, select, [role="textbox"]',
            ) ||
              (target instanceof HTMLElement && target.isContentEditable) ||
              (event.key === ' ' &&
                target.closest(
                  'button, summary, [role="button"], [role="checkbox"], [role="switch"]',
                )))
          )
            return;

          const from: number = keyboardTarget ?? window.scrollY;
          const documentHeight: number =
            document.scrollingElement?.scrollHeight ?? 0;
          const bottom: number = Math.max(
            0,
            documentHeight - window.innerHeight,
          );
          const pageStep: number = Math.round(window.innerHeight * 0.875);
          let destination: number;
          switch (event.key) {
            case 'ArrowUp':
              destination = from - 40;
              break;
            case 'ArrowDown':
              destination = from + 40;
              break;
            case 'PageUp':
              destination = from - pageStep;
              break;
            case 'PageDown':
              destination = from + pageStep;
              break;
            case 'Home':
              destination = 0;
              break;
            case 'End':
              destination = bottom;
              break;
            case ' ':
              destination = from + (event.shiftKey ? -pageStep : pageStep);
              break;
            default:
              return;
          }
          event.preventDefault();
          const top: number = Math.round(
            gsap.utils.clamp(0, bottom, destination),
          );
          if (top === from) {
            if (visit) cancelAutomaticScroll();
            return;
          }
          visit = undefined;
          compassPending = false;
          // Finish handing off from native scroll input before expecting a
          // scroll position written by the keyboard animation itself.
          if (keyboardTarget === undefined) expectedScroll = undefined;
          keyboardTarget = top;
          restIntent = false;
          setRestMessage(false);
          updateScrollPosition(window.scrollY);
          queueFrame();
        };
        const returnFromBench = (event: MouseEvent): void => {
          if (!isCompassActivation(event) || restTime === 0) return;
          event.preventDefault();
          compassPending = true;
          visit = undefined;
          keyboardTarget = undefined;
          expectedScroll = window.scrollY;
          restIntent = false;
          setRestMessage(false);
          queueFrame();
        };
        compass?.addEventListener('click', returnFromBench);
        trigger.setAttribute('data-animal-encounters', '');
        const layoutObserver: ResizeObserver | undefined =
          typeof ResizeObserver === 'undefined'
            ? undefined
            : new ResizeObserver((entries): void => {
                bubblesDirty ||= entries.some(
                  ({ target }) => target !== trigger,
                );
                queueLayout();
              });
        layoutObserver?.observe(trigger);
        layoutObserver?.observe(viewport);
        chapters.forEach((chapter) => layoutObserver?.observe(chapter));
        window.addEventListener('resize', queueLayout);
        horizontalBalloonMedia.addEventListener('change', queueLayout);
        window.addEventListener('scroll', queueScroll, { passive: true });
        window.addEventListener('wheel', resumeNativeScroll, {
          passive: true,
        });
        window.addEventListener('touchmove', resumeNativeScroll, {
          passive: true,
        });
        window.addEventListener('keydown', scrollWithKey);
        const startVisit = (distance: number): void => {
          compassPending = false;
          keyboardTarget = undefined;
          const startDistance: number = displayedDistance ?? targetDistance;
          visit = {
            distance,
            from: startDistance,
            start: performance.now() + restTime * 1000,
            duration: Math.max(
              250,
              (Math.abs(startDistance - distance) / automaticSpeed) * 1000,
            ),
          };
          expectedScroll = window.scrollY;
          needsRefresh = true;
          queueFrame();
        };
        goToAnimal.current = (animal): void => {
          restIntent = false;
          setRestMessage(false);
          startVisit(animal.distance);
        };
        sitOnBench.current = (): void => {
          if (restIntent) return;
          compassPending = false;
          keyboardTarget = undefined;
          restIntent = true;
          if (restTime > 0) {
            visit = undefined;
            expectedScroll = window.scrollY;
            queueFrame();
          } else if (!reachedTrailEnd(window.scrollY)) {
            startVisit(1);
          } else {
            visit = undefined;
            expectedScroll = undefined;
            queueScroll();
          }
        };
        queueLayout();
        return (): void => {
          goToAnimal.current = null;
          sitOnBench.current = null;
          window.cancelAnimationFrame(frame);
          window.removeEventListener('scroll', queueScroll);
          window.removeEventListener('wheel', resumeNativeScroll);
          window.removeEventListener('touchmove', resumeNativeScroll);
          window.removeEventListener('keydown', scrollWithKey);
          compass?.removeEventListener('click', returnFromBench);
          window.removeEventListener('resize', queueLayout);
          horizontalBalloonMedia.removeEventListener('change', queueLayout);
          layoutObserver?.disconnect();
          trigger.removeAttribute('data-animal-encounters');
          landscape.style.removeProperty('transform');
          flights.forEach(({ element }) => {
            element.style.removeProperty('opacity');
          });
          footprints.forEach(({ element, fade }) => {
            fade?.cancel();
            element.removeAttribute('data-active');
          });
          foreground?.style.removeProperty('transform');
          setRestMessage(false);
          overlookBirds?.dispose();
          renderRest(0);
          renderTrailFacing(0);
          body.removeAttribute('transform');
          limbs.forEach(({ element }) => element.removeAttribute('transform'));
          position.setAttribute('transform', 'translate(194 418)');
          animalFigures.forEach((animal) =>
            animal.removeAttribute('data-speaking'),
          );
          chapters.forEach((chapter: HTMLElement): void => {
            chapter.removeAttribute('data-near-animal');
            chapter.removeAttribute('data-bubble-side');
            chapter.style.removeProperty('transform');
            chapter.style.removeProperty('--bubble-tail');
            chapter.style.removeProperty('--bubble-tail-length');
          });
        };
      },
    );

    return (): void => motion.revert();
  }, []);

  return (
    <div className="forest-trail" ref={scene}>
      <span
        className="sr-only"
        role="img"
        aria-label="Een kronkelend wandelpad door een dennenbos, langs een huisje en rivier naar een uitkijkpunt"
      />
      <div className="forest-landscape" ref={camera}>
        <img
          className="forest-backdrop"
          src="./trail-day.svg"
          fetchPriority="high"
          width="500"
          height="460"
          alt=""
        />
        <img
          className="forest-backdrop forest-backdrop-night"
          src="./trail-night.svg"
          width="500"
          height="460"
          alt=""
        />
        <svg
          className="forest-sky-lights"
          viewBox="0 0 500 460"
          aria-hidden="true"
        >
          <g className="forest-sun">
            <circle r="35" fill="#ffe2a1" opacity=".16" />
            <circle r="23" fill="#ffe2a1" opacity=".94" />
          </g>
          <g className="forest-moon">
            <circle r="28" fill="#e4e6d9" opacity=".1" />
            <path d="M12 9A17 17 0 0 1-3-17 17 17 0 1 0 12 9Z" fill="#e4e6d9" />
          </g>
        </svg>
        <svg className="forest-figures" viewBox="0 0 500 460">
          <defs>
            <mask id={ridgeMask}>
              <rect width="500" height="460" fill="white" />
              <use href={`${landscapeUrl}#ridge`} fill="black" />
              <use href={`${landscapeUrl}#forest-floor`} fill="white" />
            </mask>
          </defs>
          <ForestLandmarks signposts={signposts} />
          <ForestBirds artworkId={birdArtwork} />
          <path
            ref={route}
            fill="none"
            d="M194 418C231 396 304 377 305 329C309 304 266 289 231 277C194 264 199 249 245 241C286 232 327 226 333 210C337 195 288 190 293 177C295 171 307 165 302 159C296 152 283 148 279 137"
          />
          {animalStops.map((animal: ForestAnimal): React.JSX.Element => {
            const isFox: boolean = animal === fox;
            const label: string = `Ga naar ${animal.name}`;
            return (
              <g
                key={animal.image}
                className={isFox ? 'forest-animal forest-fox' : 'forest-animal'}
                role="button"
                tabIndex={0}
                aria-label={label}
                onClick={(): void => visitAnimal(animal)}
                onKeyDown={(event: React.KeyboardEvent<SVGGElement>): void => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    visitAnimal(animal);
                  }
                }}
              >
                <title>{label}</title>
                <rect
                  className="forest-hit-target"
                  x={animal.x - 0.5}
                  y={animal.y - animal.height / 2 - 0.5}
                  width="1"
                  height="1"
                />
                <rect
                  className="forest-focus-ring"
                  x={animal.x - animal.width / 2 - 1.5}
                  y={animal.y - animal.height - 1.5}
                  width={animal.width + 3}
                  height={animal.height + 3}
                  rx="2.5"
                  fill="none"
                  pointerEvents="none"
                />
                <image
                  href={`./bosdieren/${animal.image}`}
                  x={animal.x - animal.width / 2}
                  y={animal.y - animal.height}
                  width={animal.width}
                  height={animal.height}
                />
              </g>
            );
          })}
          <ForestBench
            seatId={benchSeatId}
            onSit={() => sitOnBench.current?.()}
          />
          <ForestBenchRail id={benchRailId} />
          <g mask={`url(#${ridgeMask})`}>
            <g aria-hidden="true" fill="#584535">
              {Array.from({ length: footprintSlots }, (_, index) => (
                <ellipse
                  key={index}
                  className="forest-footprint"
                  rx="2.15"
                  ry="1.15"
                  opacity="0"
                />
              ))}
            </g>
            <ForestWalker position={walker} figure={figure} />
            <ForestBoxer position={boxer} />
          </g>
          <use
            data-front-bench-seat=""
            href={`#${benchSeatId}`}
            opacity="0"
            pointerEvents="none"
            aria-hidden="true"
          />
          <use
            data-front-bench-rail=""
            href={`#${benchRailId}`}
            opacity="0"
            pointerEvents="none"
            aria-hidden="true"
          />
          <ForestRestBubble />
          <PerchingBirds artworkId={birdArtwork} />
        </svg>
      </div>
    </div>
  );
});
