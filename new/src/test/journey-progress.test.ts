import { expect, test } from 'vitest';
import { createJourneyProgress } from '../lib/journeyProgress';

test('houdt de snelheid vloeiend bij de haltes en kan er rechtstreeks naartoe', (): void => {
  const arrivals: number[] = [0, 0.08, 0.73, 0.95, 1];
  const distances: number[] = [0, 0.13, 0.51, 0.92, 1];
  const journey: ReturnType<typeof createJourneyProgress> =
    createJourneyProgress(arrivals, distances);
  const step: number = 0.0001;

  arrivals.slice(1, -1).forEach((arrival: number, index: number): void => {
    const distance: number = distances[index + 1];
    expect(journey.distanceAt(arrival)).toBeCloseTo(distance, 7);
    expect(journey.progressAt(distance)).toBeCloseTo(arrival, 5);
    const incoming: number =
      (distance - journey.distanceAt(arrival - step)) / step;
    const outgoing: number =
      (journey.distanceAt(arrival + step) - distance) / step;
    expect(incoming).toBeGreaterThan(0);
    expect(outgoing).toBeCloseTo(incoming, 2);
  });
});
