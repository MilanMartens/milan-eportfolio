import landscape from '../assets/bosroute.svg?raw';

export type TrailLight = 'day' | 'night';

// Each row maps an original SVG colour to its daylight and moonlight colours.
// Both images come from the same drawing so the camera, path and masks align.
const colours: Record<string, readonly [string, string]> = {
  // Sky, clouds and distant mountains
  '#224953': ['#83b7be', '#18243b'],
  '#a8ad79': ['#e0cf97', '#536978'],
  '#ebd9a0': ['#fff0c9', '#a8bcc8'],
  '#6a8980': ['#8eada1', '#526a78'],
  '#a5ad92': ['#cbd4b0', '#889aa2'],
  '#597d73': ['#719184', '#405967'],
  '#54786b': ['#789882', '#405d64'],
  '#76917b': ['#a7b48a', '#668387'],
  '#668474': ['#8ba486', '#516e71'],
  '#4d7165': ['#6b8a75', '#3a555e'],
  '#507468': ['#688e79', '#3a555e'],
  // Forest, foliage and river
  '#365e51': ['#597e60', '#304d52'],
  '#294d40': ['#527553', '#233e42'],
  '#414b39': ['#546349', '#334447'],
  '#56765e': ['#769267', '#456467'],
  '#416451': ['#658664', '#345256'],
  '#63816a': ['#8da27b', '#4f7070'],
  '#17372f': ['#365b48', '#1b3239'],
  '#142e28': ['#2b493a', '#142a33'],
  '#658873': ['#7d9d6d', '#4a6f69'],
  '#83a082': ['#a0b784', '#658780'],
  '#46675c': ['#65816b', '#3a595f'],
  '#718d7c': ['#8da78f', '#5a777c'],
  '#577c68': ['#7ba28a', '#3e606a'],
  '#648d80': ['#85b4ab', '#5b808b'],
  '#3d6863': ['#548a83', '#365966'],
  '#abd2ba': ['#c3e1c4', '#91b2bd'],
  // Trail, timber and the cabin window
  '#c3b28e': ['#e2cca0', '#a59c84'],
  '#d1b487': ['#d7bb8c', '#9c907a'],
  '#cba675': ['#c9a771', '#8b806d'],
  '#233e34': ['#38563f', '#1b3338'],
  '#9b805d': ['#a68a62', '#796e62'],
  '#7b654d': ['#8a7052', '#625851'],
  '#63463d': ['#754d3f', '#503f42'],
  '#856851': ['#9b7955', '#6b5c53'],
  '#705944': ['#80674a', '#5d534b'],
  '#af946a': ['#bc9d70', '#8c7d68'],
  '#856b50': ['#937655', '#6d6053'],
  '#e1bd79': ['#e1bd79', '#ffce7e'],
};

function landscapeFor(light: TrailLight): string {
  const index: number = light === 'day' ? 0 : 1;
  const svg: string = landscape.replace(
    /#[0-9a-f]{6}\b/gi,
    (colour: string): string =>
      colours[colour.toLowerCase()]?.[index] ?? colour,
  );
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const trailBackdrops: Record<TrailLight, string> = {
  day: landscapeFor('day'),
  night: landscapeFor('night'),
};
