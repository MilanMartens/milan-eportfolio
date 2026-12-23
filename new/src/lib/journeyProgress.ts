interface JourneyProgress {
  distanceAt: (progress: number) => number;
  progressAt: (distance: number) => number;
}

export function createJourneyProgress(
  arrivals: readonly number[],
  distances: readonly number[],
): JourneyProgress {
  const widths: number[] = arrivals
    .slice(1)
    .map((arrival: number, index: number): number => arrival - arrivals[index]);
  const rates: number[] = widths.map(
    (width: number, index: number): number =>
      (distances[index + 1] - distances[index]) / width,
  );
  // A shared slope at each stop keeps the walking speed continuous.
  const slopes: number[] = arrivals.map((_: number, index: number): number => {
    if (index === 0) return rates[0];
    if (index === rates.length) return rates[index - 1];
    const before: number = widths[index - 1];
    const after: number = widths[index];
    const leftWeight: number = 2 * after + before;
    const rightWeight: number = after + 2 * before;
    return (
      (leftWeight + rightWeight) /
      (leftWeight / rates[index - 1] + rightWeight / rates[index])
    );
  });

  function distanceAt(progress: number): number {
    if (progress <= 0) return distances[0];
    if (progress >= 1) return distances[distances.length - 1];
    const end: number = arrivals.findIndex(
      (arrival: number): boolean => progress <= arrival,
    );
    const start: number = end - 1;
    const width: number = widths[start];
    const t: number = (progress - arrivals[start]) / width;
    const remaining: number = 1 - t;
    return (
      remaining ** 2 *
        ((1 + 2 * t) * distances[start] + t * width * slopes[start]) +
      t ** 2 * ((3 - 2 * t) * distances[end] - remaining * width * slopes[end])
    );
  }

  function progressAt(distance: number): number {
    let low: number = 0;
    let high: number = 1;
    for (let step: number = 0; step < 20; step += 1) {
      const middle: number = (low + high) / 2;
      if (distanceAt(middle) < distance) low = middle;
      else high = middle;
    }
    return (low + high) / 2;
  }

  return { distanceAt, progressAt };
}
