# Werkafspraken — Milan Martens

Deze afspraken gelden voor mij en voor AI-tools. Lees ook de bestaande
[inhoudsafspraken](content.md) en de [stijlgids](styles.md) voordat je aan de
site werkt.

## Inhoud en taal

- Schrijf eenvoudig Nederlands: ‘ik’ voor mijn verhaal, ‘je’ voor bezoekers.
  Gebruik korte titels en benoem wat een link of knop doet.
- Beschrijf bij projecten het probleem, mijn eigen bijdrage en de technologie
  als die informatie bevestigd is. Voeg geen fictieve projecten, cijfers,
  ervaringsniveaus, logo’s, reviews of placeholdertekst toe. Noteer missende
  feiten en credits in `content.md`; houd concrete beeldacties bij in `TODO.md`.
- Werk projecten, vaardigheden en contactlinks bij in `src/data/content.ts`.
  Controleer bij inhoudswijzigingen of de korte Home-ballonnen nog kloppen
  met Over mij, Projecten en Contact.

## Design system en componenten

| Onderdeel                                                     | Bron in de code                                                                                                                                                                                                |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kleuren, lettertypes, componentstijlen en bestaande afstanden | [`src/styles.css`](../src/styles.css): `@theme`, gedeelde `:root`-variabelen met `light-dark()` en de bestaande layout- en componentregels.                                                                    |
| Gedeelde navigatie, footer en themabediening                  | [`Layout.tsx`](../src/components/templates/Layout.tsx), [`navigation.ts`](../src/lib/navigation.ts), [`theme-init.js`](../src/theme-init.js).                                                                  |
| Herbruikbare UI                                               | [`src/components/`](../src/components/): atoms, molecules, organisms, templates en pages. Zoek bestaand gebruik van `PortfolioImage` en `ProjectDetailsDialog` voordat je een nieuw beeldvak of dossier maakt. |
| Wandeling en illustraties                                     | [`ForestWalk.tsx`](../src/components/organisms/ForestWalk.tsx), [`bosroute.svg`](../src/assets/bosroute.svg) en [`journeyProgress.ts`](../src/lib/journeyProgress.ts).                                         |

- Hergebruik bestaande semantische tokens. Als dezelfde nieuwe afstand op
  meerdere plaatsen terugkomt, geef die één semantische naam in
  `src/styles.css`. Gebruik de gedeelde `--space-*`-schaal voor
  componentafstanden, `--page-gutter` voor de paginarand en
  `--control-target` voor de ondergrens van klikzones. Houd tekenkundige
  afstanden en SVG-coördinaten bij hun illustratie.
- Gebruik links voor navigatie en knoppen voor acties. Maak hover, focus en
  selectie zichtbaar; voorzie een uitgeschakelde of foutstatus waar van
  toepassing. Geef betekenisvolle beelden een passende `alt`.
- Behoud de gewone navigatie naast het landschap, de stilstaande versie bij
  verminderde beweging en één gedeelde scroll-update voor wandelaar en camera.
  Houd laad-, lege en foutstatussen van GitHub apart en laat de profiel-link
  beschikbaar bij uitval.

## Controle vóór oplevering

- Gebruik Node.js 22 of nieuwer. Draai `npm test`, `npm run build`,
  `npm run lint` en `npm run format:check`; vermeld wat echt is uitgevoerd.
  Gebruik expliciete TypeScript-types en behoud de bestaande CI-controles.
- Controleer gewijzigde onderdelen in beide thema’s op 320 px en desktop,
  bij 200% browserzoom en met het toetsenbord. Richt op minstens 4,5:1
  tekstcontrast, zichtbare focus en klikzones van minstens 44 × 44 CSS-pixels.
- Behoud de vier Vite-ingangen. `scripts/build.mjs` rendert hun gedeelde
  React-document met `src/entries/prerender.tsx`; de browser hydrateert via
  `src/entries/renderPage.tsx`. Lees browserstatus via effecten of een
  serverveilige snapshot. Controleer de bestanden in `dist` en test daarna
  de interacties; zie het [ontwerpverslag](../docs/ontwerpverslag.md).
