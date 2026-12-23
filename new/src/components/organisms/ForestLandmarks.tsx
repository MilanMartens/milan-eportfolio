import { pageHref } from '../../lib/navigation';

interface Signpost {
  label: string;
  x: number;
  y: number;
  width: number;
}

export function ForestLandmarks({
  signposts,
}: {
  signposts: readonly Signpost[];
}): React.JSX.Element {
  return (
    <>
      <g className="forest-signposts" aria-hidden="true">
        {signposts.map(({ label, x, y, width }) => (
          <g key={label} transform={`translate(${x} ${y})`}>
            <path d="M3 19q8-2 17 0l-3 2H5Z" fill="#394f42" />
            <path d="m10 6 3-.3 1 13-4 1Z" fill="#705944" />
            <path
              d={`M0 1l${width - 7} -1 7 5.5-6 4.5-0.8-.5L0 11Z`}
              fill="#6c5540"
              stroke="#8c7355"
              strokeWidth=".55"
            />
            <path d="m2 2.4 8-.4" stroke="#ad8b63" strokeWidth=".5" />
            <text x="4" y="8.3">
              {label}
            </text>
          </g>
        ))}
      </g>
      <g aria-hidden="true" fill="#8ca17f" opacity=".8">
        <g transform="translate(201 247)">
          <path
            className="forest-grass"
            d="M0 0q1-5-3-8l1 5-4-3 4 6Zm0 0q0-6 5-9L3-4l5-3-4 7Z"
          />
        </g>
        <g transform="translate(339 308)">
          <path
            className="forest-grass"
            d="M0 0q1-6-4-9l2 5-4-2 4 6Zm0 0 2-9 1 5 4-4-3 8Z"
          />
        </g>
      </g>
      <g transform="translate(-72 94)">
        <a
          className="forest-mailbox"
          href={pageHref('home', 'contact')}
          aria-label="Brievenbus: neem contact op"
        >
          <title>Brievenbus — neem contact op</title>
          <rect
            className="forest-hit-target"
            x="255"
            y="152"
            width="1"
            height="1"
          />
          <rect
            className="forest-focus-ring"
            x="245"
            y="143"
            width="21"
            height="19"
            rx="2"
            fill="transparent"
          />
          <path d="m254 151 3-1v9l-3 1Z" fill="#705944" />
          <path
            d="M247 152v-4a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4Z"
            fill="#8d4537"
            stroke="#572f2b"
            strokeWidth=".65"
          />
          <path d="M250 147h8v3h-8Z" fill="#fff4e4" />
          <path
            d="m250 147 4 1.8 4-1.8"
            fill="none"
            stroke="#795018"
            strokeWidth=".5"
          />
          <path
            d="M261 146v-3h3"
            fill="none"
            stroke="#f2cc78"
            strokeWidth=".9"
          />
        </a>
      </g>
    </>
  );
}
