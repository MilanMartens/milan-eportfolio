# Milan Martens — e-portfolio

Een responsive portfolio met React, TypeScript, Vite en Tailwind CSS. De inhoud en het kookaburra-logo zijn afkomstig uit het [oorspronkelijke portfolio](https://milanmartens.github.io/milan-eportfolio/).

## Lokaal werken

Gebruik Node.js 22 of nieuwer.

```sh
npm ci
npm run dev
npm test
npm run build
npm run lint
npm run format:check
```

De productiebestanden staan in `dist`. `npm run build` rendert Home, Over mij, Projecten en Contact met hun React-componenten naar vier statische HTML-bestanden. In de browser neemt React dezelfde HTML over om de interacties te activeren. De afzonderlijke pagina's zijn direct bereikbaar via `over/`, `projecten/` en `contact/`, zonder server-side SPA-fallback.

## Publicatie naast het oorspronkelijke portfolio

De doelrepository is [MilanMartens/milan-eportfolio](https://github.com/MilanMartens/milan-eportfolio). Het [oorspronkelijke portfolio](https://milanmartens.github.io/milan-eportfolio/) blijft op de bestaande hoofd-URL. Deze versie staat als zelfstandig project onder `new/` in de repository. De beoogde URL is `https://milanmartens.github.io/milan-eportfolio/new/`; die is pas live na een geslaagde deployment.

De Pages-workflow bouwt het originele project in de repositoryroot en deze versie in `new/`. Daarna kopieert hij de volledige inhoud van `new/dist/` naar `dist/new/` en publiceert hij de gecombineerde `dist/` als één artefact. Publiceer `new/dist/` nooit op zichzelf naar de root: dan vervangt Pages het oorspronkelijke portfolio.

Behoud in `new/vite.config.ts` de relatieve Vite-base (`./`). Zo werken de navigatie, gegenereerde scripts en stijlen, projectbeelden en cv-PDF lokaal en onder `/milan-eportfolio/new/`. Controleer na publicatie de oorspronkelijke homepage en de directe links naar `new/`, `new/over/`, `new/projecten/` en `new/contact/`. Een push naar `main` start de Pages-deployment.

De gecombineerde build is lokaal onder `/milan-eportfolio/` gecontroleerd: de oorspronkelijke homepage en cv-link bleven werken, en de vier nieuwe routes, hun lokale bestanden en het nieuwe cv laadden onder `/new/`. Dit bevestigt de buildindeling; een GitHub Pages-deployment is nog niet uitgevoerd.

De themawisselaar in de navigatie geldt voor alle pagina’s. Vite neemt `src/theme-init.js` rechtstreeks op in elke HTML-head. Het script past vóór de eerste weergave de opgeslagen voorkeur toe (of de systeemvoorkeur bij een eerste bezoek). De sleutel `portfolio-trail-light` is behouden, zodat eerder gekozen dag- en nachtstanden blijven werken.

## Inhoud aanpassen

Voeg zelf aangeleverde projecten toe aan `projects` in `src/data/content.ts`. Optionele bijdragen en links worden alleen getoond als ze ingevuld zijn. Vul `githubRepository` in als een project ook op GitHub staat, om dubbele weergave te voorkomen. In hetzelfde bestand staan de vaardigheden, de GitHub-gebruikersnaam en de beschikbare contactlinks.

Wijzig het e-mailadres op Contact via `contactEmail` in `src/data/content.ts`. Voor een nieuw cv vervang je `public/cv-milan-martens.pdf`. Kies je een andere bestandsnaam, pas dan ook `cvFile` in `src/data/content.ts` aan. De huidige PDF komt uit het oorspronkelijke portfolio.

De GitHub-API haalt openbare repositories op met vervolgpaginering. De nieuwste en populairste aanvullende repositories worden getoond; projecten die al in een andere selectie voorkomen worden niet herhaald. Daardoor kan een categorie minder dan drie items bevatten. Zonder authenticatie geldt een API-snelheidslimiet; bij een fout verschijnt een melding.

Vitest, React Testing Library en user-event testen bezoekersgedrag. ESLint controleert React- en TypeScript-code; `eslint-config-prettier` voorkomt conflicten met Prettier. GitHub Actions controleert tests, build, ESLint en Prettier bij pull requests en pushes naar `main` of `master`. Openstaande taken staan in `TODO.md`.

`PortfolioImage` reserveert de meegegeven beeldverhouding en toont bij ontbrekende of mislukte afbeeldingen een neutrale placeholder. Geef inhoudelijke afbeeldingen een beschrijvende `alt`; gebruik een lege `alt` voor decoratie. De vogels in de bosillustratie op Home gebruiken `src/assets/kookaburra_animatie.svg` en vliegen op SVG-routes binnen het landschap. De dennen in `src/assets/bosroute.svg` maskeren de vogels wanneer ze erachterdoor vliegen. Bij verminderde beweging zijn ze verborgen.

De homepage gebruikt GSAP voor de wandelanimatie en het meten van het SVG-pad. Handmatig scrollen en klikken op een dier gebruiken dezelfde browserframe-update voor de wandelaar en de camera in `src/components/organisms/ForestWalk.tsx`. Houd het pad en de vaste posities van de dieren afgestemd op de route in `src/assets/bosroute.svg`. De tekstballonnen worden zichtbaar rond de haltes, of bij aankomst tijdens een automatische wandeling. Met verminderde beweging staat de scène stil en blijven de teksten zichtbaar.
