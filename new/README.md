# Milan Martens — e-portfolio

Een persoonlijk e-portfolio voor mijn individuele UI/UX-opdracht, gebouwd met React, TypeScript, Vite en Tailwind CSS. Op Home ontdek je mijn verhaal via een interactieve boswandeling. Via de navigatie ga je rechtstreeks naar Over mij, Projecten of Contact. Het kookaburra-logo en het cv komen uit het [oorspronkelijke portfolio](https://milanmartens.github.io/milan-eportfolio/).

## Lokaal werken

Gebruik Node.js 22 of nieuwer. Voer vanaf de repositoryroot uit:

```sh
cd new
npm ci
npm run dev
```

Open de lokale URL die Vite in de terminal toont. Voer de controles en de productiebuild uit vanuit `new/`, in een aparte terminal of na het stoppen van de devserver:

```sh
npm test
npm run build
npm run lint
npm run format:check
```

Vitest, React Testing Library en user-event testen bezoekersgedrag. ESLint controleert React- en TypeScript-code; `eslint-config-prettier` voorkomt conflicten met Prettier.

De productiebestanden staan in `new/dist/`. Het [buildscript](scripts/build.mjs) rendert Home, Over mij, Projecten en Contact naar vier statische HTML-bestanden. In de browser neemt React dezelfde HTML over om de interacties te activeren. De afzonderlijke pagina's zijn direct bereikbaar via `over/`, `projecten/` en `contact/`, zonder server-side SPA-fallback.

## Documentatie

- [Ontwerpverslag](docs/ontwerpverslag.md): doelgroep, ontwerprichtingen, eigen ontwerpkeuzes en iteraties met screenshots.
- [AGENTS.md](.agents/AGENTS.md): werkafspraken voor wijzigingen aan inhoud, code en vormgeving.
- [content.md](.agents/content.md): sitemap, kernboodschappen, ontbrekende inhoud en beeldcredits.
- [styles.md](.agents/styles.md): visuele stijl, dag- en nachtthema, tokens en componenten op mobiel en desktop.
- [TODO.md](TODO.md): openstaande taken.
