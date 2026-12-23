interface BenchPoint {
  x: number;
  y: number;
}

const benchOffset: BenchPoint = { x: 30.48, y: 17.16 };
const benchScale: number = 0.88;
const railStart: BenchPoint = { x: 247, y: 128.6 };
const railEnd: BenchPoint = { x: 266, y: 131.3 };

export const benchTransform: string = `translate(${benchOffset.x} ${benchOffset.y}) scale(${benchScale})`;
export const benchRailOutline: string = `M${railStart.x} ${railStart.y}L${railEnd.x} ${railEnd.y}l-.3 3-19-2.6Z`;

// Place the claws along the same top edge that is painted by ForestBenchRail.
export const benchPerches: readonly BenchPoint[] = [0.09, 0.93].map(
  (fraction: number): BenchPoint => ({
    x:
      benchOffset.x +
      benchScale * (railStart.x + (railEnd.x - railStart.x) * fraction),
    y:
      benchOffset.y +
      benchScale * (railStart.y + (railEnd.y - railStart.y) * fraction),
  }),
);
