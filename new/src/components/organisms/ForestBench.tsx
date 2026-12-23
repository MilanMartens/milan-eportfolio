import { benchRailOutline, benchTransform } from '../../lib/overlookBench';

export function ForestBench({
  onSit,
  seatId,
}: {
  onSit: () => void;
  seatId: string;
}): React.JSX.Element {
  return (
    <g
      className="forest-bench"
      role="button"
      tabIndex={0}
      aria-label="Wandel naar het bankje en ga zitten"
      onClick={onSit}
      onKeyDown={(event: React.KeyboardEvent<SVGGElement>): void => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSit();
        }
      }}
    >
      <title>Ga even zitten bij het uitzicht</title>
      <rect
        className="forest-hit-target"
        x="253"
        y="134"
        width="1"
        height="1"
      />
      <rect
        className="forest-focus-ring"
        x="238"
        y="122"
        width="31"
        height="25"
        rx="3"
        fill="transparent"
      />
      <g transform={benchTransform} strokeLinecap="round">
        <g fill="#304f44" opacity=".32">
          <ellipse cx="243" cy="138.8" rx="1.5" ry=".5" />
          <ellipse cx="260" cy="140.1" rx="1.5" ry=".5" />
          <ellipse cx="248" cy="142.2" rx="1.7" ry=".55" />
          <ellipse cx="265" cy="143.2" rx="1.7" ry=".55" />
        </g>
        <path
          fill="none"
          stroke="#6b5945"
          strokeWidth="1.2"
          d="m243.7 131-.7 7.7m17.1-5.3-.1 6.6"
        />
      </g>
      <g id={seatId} transform={benchTransform} strokeLinecap="round">
        <path fill="#ad916c" d="m242 130 19 2.4 5 3.8-18.7-2Z" />
        <path fill="#80684d" d="m247.3 134.2 18.7 2-.3 1.2-18.6-2Z" />
        <path
          d="m247.5 133.8 17.4 1.9"
          fill="none"
          stroke="#cfb28a"
          strokeWidth=".55"
        />
      </g>
    </g>
  );
}

export function ForestBenchRail({ id }: { id: string }): React.JSX.Element {
  return (
    <g pointerEvents="none">
      <g
        id={id}
        className="forest-bench-rail"
        transform={benchTransform}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          fill="none"
          stroke="#5b4e3e"
          strokeWidth="1.35"
          d="M248.9 130.4 248 142.1M265.1 132.7 265 143.1"
        />
        <path
          fill="#8e7054"
          stroke="#6b5744"
          strokeWidth=".55"
          d={benchRailOutline}
        />
        <path
          fill="none"
          stroke="#b09673"
          strokeWidth=".6"
          d="m248 129.5 16.8 2.4"
        />
        <path
          fill="none"
          stroke="#685440"
          strokeWidth=".55"
          d="m247.9 131.1 16.8 2.3"
        />
      </g>
    </g>
  );
}

export function ForestRestBubble(): React.JSX.Element {
  return (
    <g
      className="forest-rest-bubble"
      role="status"
      aria-hidden="true"
      pointerEvents="none"
    >
      <rect
        x="228"
        y="104"
        width="54"
        height="12"
        rx="4"
        fill="#142e28"
        stroke="#d8b66a"
        strokeWidth=".35"
      />
      <circle
        cx="254"
        cy="117.7"
        r="1"
        fill="#142e28"
        stroke="#d8b66a"
        strokeWidth=".25"
      />
      <text x="255" y="111.8" textAnchor="middle" fill="#fff4e4">
        To be continued…
      </text>
    </g>
  );
}
