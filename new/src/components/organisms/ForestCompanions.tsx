import { useId, type Ref } from 'react';

import { boxerLegs, polygonPath, walkerLegs } from './forestLegPoses';

function ForestBackpack(): React.JSX.Element {
  return (
    <g>
      <g data-pack-item=".43" opacity="0">
        <path d="m-11-22-1-5 5-1 2 6Z" fill="#397f79" />
        <path d="m-11-26 4-1" stroke="#fff1d8" />
      </g>
      <g data-pack-volume="">
        <path d="m-11-23 1-2h2l1 2" fill="none" strokeLinecap="round" />
        <path d="m-6-24-5 1-3 5 1 5 5 2 3-4Z" fill="#915234" />
        <path d="m-6-24-5 1-3 5 5 1 3-3Z" fill="#dfaa76" />
        <path d="m-11-17 3 1-1 3-3-1Z" fill="#bd8056" />
      </g>
      <g data-pack-item=".19" opacity="0">
        <path d="m-13-21-2 2 1 6 2 1 1-2-1-6Z" fill="#fff1d8" />
        <path d="m-14-17 2 1" stroke="#915234" />
      </g>
      <g data-pack-item=".7" opacity="0">
        <path d="m-14-13 6 1 1 2-2 2-6-2-1-2Z" fill="#a8ad79" />
        <path d="m-14-13 2 2-1 1-2-2Z" fill="#658873" />
      </g>
    </g>
  );
}

export function ForestWalker({
  position,
  figure,
}: {
  position: Ref<SVGGElement>;
  figure: Ref<SVGGElement>;
}): React.JSX.Element {
  const backpackId = useId();
  return (
    <g
      className="forest-walker"
      ref={position}
      transform="translate(194 418)"
      aria-hidden="true"
      pointerEvents="none"
    >
      <g ref={figure} stroke="#29252a" strokeWidth=".7" strokeLinejoin="round">
        <defs>
          <g id={backpackId}>
            <ForestBackpack />
          </g>
        </defs>
        <ellipse
          data-walker-shadow=""
          rx="6.5"
          ry="1.25"
          fill="#584535"
          opacity=".24"
          stroke="none"
        />
        <g data-pack-detached="" visibility="hidden">
          <ellipse
            data-pack-shadow=""
            cx="-10"
            cy="-8"
            rx="6"
            ry="1.2"
            fill="#584535"
            opacity="0"
            stroke="none"
          />
          <use href={`#${backpackId}`} />
        </g>
        {walkerLegs.map(({ fill, standing, phase }) => (
          <path
            key={phase}
            data-seat-leg=""
            d={polygonPath(standing)}
            fill={fill}
          />
        ))}
        <g data-seat-torso="">
          <path
            data-step="backward"
            d="m1-22 4 2 2 5-2 2-4-3-2-4Z"
            fill="#386560"
          />
          <use data-pack-worn="" data-pack-pivot="" href={`#${backpackId}`} />
          <path d="m-5-23 5-2 4 4 1 9-5 2-7-2Z" fill="#397f79" />
          <path d="m-5-23 5-2 4 4-5 2Z" fill="#67a095" />
          <path
            data-pack-worn=""
            d="m-7-22 3-1 3 4 1 5-2 1-1-5Z"
            fill="#744339"
          />
          <g data-step="forward">
            <path d="m-4-22 4 1 1 5 4 2-2 3-6-3-2-5Z" fill="#51958a" />
            <path d="m3-15 3 1 1 2-2 2-3-2Z" fill="#e5b986" />
          </g>
          <g data-trail-head="">
            <path d="m-3-29 5-1 2 3 2 2-2 1-1 2-5-1-2-4Z" fill="#e5b986" />
            <path d="m-5-29 2-4 5-1 3 4 4 1-2 1-8 1-5-1Z" fill="#bd8056" />
            <path d="m-3-33 5-1 3 4-6 1Z" fill="#dfaa76" stroke="none" />
            <circle cx="2.5" cy="-26.5" r=".55" fill="#171620" stroke="none" />
          </g>
          <g data-overlook-head="" opacity="0">
            <path d="m-3-29 6-1 2 3-2 4-3 1-4-3Z" fill="#e5b986" />
            <path d="m-4-29 6-1 1 4-2 3-5-2Z" fill="#744339" />
            <path d="m-5-29 2-4 5-1 3 3 4-1-3 3-6 2Z" fill="#bd8056" />
            <path d="m-3-33 5-1 3 3-5 2Z" fill="#dfaa76" stroke="none" />
          </g>
        </g>
        <g data-pack-reach="" opacity="0">
          <path
            data-pack-sleeve=""
            fill="none"
            stroke="#29252a"
            strokeWidth="4.3"
            strokeLinecap="round"
          />
          <path
            data-pack-sleeve=""
            fill="none"
            stroke="#51958a"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle data-pack-hand="" r="1.65" fill="#e5b986" />
        </g>
      </g>
    </g>
  );
}

export function ForestBoxer({
  position,
}: {
  position: Ref<SVGGElement>;
}): React.JSX.Element {
  const leg = (index: number) => (
    <path
      data-boxer-leg={index}
      d={polygonPath(boxerLegs[index].standing)}
      fill={boxerLegs[index].fill}
    />
  );
  return (
    <g
      ref={position}
      className="forest-boxer"
      aria-hidden="true"
      pointerEvents="none"
      stroke="#29252a"
      strokeWidth=".65"
      strokeLinejoin="round"
    >
      <ellipse rx="9" ry="1.25" opacity=".24" fill="#584535" stroke="none" />
      <g data-boxer-facing="">
        {leg(0)}
        {leg(1)}
        <g data-boxer-torso="">
          <path d="m-9-9-3-2-1-3 2 1 3 2Z" fill="#915234" />
          <path d="m-10-10 4-3 7 1 4-3 4 4-2 5-4 2-6-3-5 1Z" fill="#bd8056" />
          <path d="m-10-10 4-3 7 1 4-3-2 4-6 1Z" fill="#dfaa76" />
          <path d="m3-11 5-2 1 2-2 5-4 2-2-2Z" fill="#fff1d8" />
        </g>
        {leg(2)}
        {leg(3)}
        <g data-boxer-head="">
          <path d="m3-15 2-4 5-1 3 2v3l3 1v4l-3 2-5-1-4-2Z" fill="#bd8056" />
          <path d="m10-15 3-1 3 2v4l-3 2-4-2Z" fill="#594238" />
          <path d="m13-14 3 0-1 2-2-1Z" fill="#171620" />
          <path d="m4-18 4-1 1 2-3 5-3-3Z" fill="#915234" />
          <path d="m11-10 3 0-1 2-3-1Z" fill="#fff1d8" stroke="none" />
          <circle cx="10.5" cy="-16" r="1" fill="#171620" stroke="none" />
          <circle cx="10.8" cy="-16.3" r=".35" fill="#fff1d8" stroke="none" />
        </g>
      </g>
    </g>
  );
}
