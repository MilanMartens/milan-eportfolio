# Visuele stijl

Deze gids beschrijft de site in `new/`. De code is de bron voor exacte
waarden, breekpunten en interacties. Zie de [werkafspraken](AGENTS.md) voor de
controles en het [inhoudsplan](content.md) voor de leesroute, teksten en credits.

## Concept

Mijn portfolio is een interactieve wereld geïnspireerd op Guild Wars 2.

De bezoeker gaat op avontuur door mijn portfolio en ontdekt onderweg
wie ik ben, welke projecten ik heb gemaakt en wat mij bezighoudt.

Kookaburra’s brengen de bosillustratie op Home tot leven. In het
reisdagboek verwijst de kookaburra naar mijn totemnaam.

De website moet persoonlijk, avontuurlijk en visueel samenhangend zijn.
Bezoekers moeten snel mijn projecten,
vaardigheden en contactgegevens kunnen vinden.

## Visuele identiteit

- Laat de sfeer van Guild Wars 2 zichtbaar terugkomen op iedere pagina.
- Laat je inspireren door avonturenkaarten, schilderachtige landschappen,
  ruwe randen en het gevoel van een wereld die je kunt ontdekken.
- Maak één samenhangende wereld in plaats van losse pagina's met
  verschillende stijlen.
- Gebruik terugkerende visuele elementen, zoals paden, markeringen,
  kaartlijnen en texturen, om pagina's met elkaar te verbinden.
- Geef iedere pagina een eigen bestemming binnen dezelfde wereld.
- Zorg dat mijn projecten en persoonlijke informatie duidelijk leesbaar
  en gemakkelijk te vinden blijven.
- Verzin geen persoonlijke gegevens, projectinformatie of details over
  mijn vogel.

## Vermijd een generieke uitstraling

- Gebruik geen standaardportfolio met alleen een donkere achtergrond
  en identieke afgeronde kaarten.
- Vermijd willekeurige gradients, glow-effecten en decoraties die niet
  bijdragen aan de sfeer of inhoud.
- Gebruik geen generieke AI-teksten of overdreven marketingtaal.
- Maak bewuste keuzes voor compositie, illustraties, typografie en
  animaties die passen bij mijn persoonlijke avontuur.
- Laat Guild Wars 2 meer zijn dan een paar kleuren of kleine icoontjes:
  het thema moet zichtbaar zijn in de volledige ervaring.

## Styling

- Volg de bestaande componentstijlen in [`src/styles.css`](../src/styles.css),
  dat Tailwind CSS importeert. Houd vaste tokens in `@theme` en
  thema-afhankelijke kleuren in de gedeelde `:root`-variabelen met `light-dark()`.
- Zoek in [`src/components/`](../src/components/) eerst een bestaand onderdeel
  met dezelfde functie.
- Gebruik eigen CSS wanneer iets niet praktisch met Tailwind CSS kan.

### Afstanden en breedtes

- Gebruik `--space-xs` tot en met `--space-xl` voor componentafstanden en
  `--space-section` voor de gedeelde grotere afstand. Geef een nieuwe afstand
  die op meerdere plekken terugkomt één semantische naam in de stylesheet.
  Houd SVG-coördinaten en tekenkundige afstanden bij de illustratie.
- De gedeelde `.container` centreert de inhoud tot maximaal `1200px` met
  `--page-gutter` aan beide zijden: `--space-lg` op smalle schermen en
  `--space-xl` vanaf `700px`. Op brede schermen krijgen de grote secties ook
  meer verticale ruimte.
- Gebruik `--control-target` als ondergrens voor klikzones (44 × 44
  CSS-pixels) en `--focus-width` voor de gedeelde focusomlijning.

## Kleuren

Gebruik de semantische variabelen bovenaan
[`src/styles.css`](../src/styles.css), zoals `--forest-surface` voor
bosvlakken, `--paper-*` voor veldnotities, `--wood-*` voor houten borden en
`--journey-note` voor vertelballonnen.

- **Dag:** lichte zand- en papiertinten, zachtgroene bosvlakken en oker
  als accent.
- **Nacht:** nachtblauw als basis, leisteenblauw voor grote bossecties en
  grijsbruin voor afwisselende secties. Deze kleuren sluiten aan op de
  nachtelijke bergen en lucht in de wandeling. Houd groen als accent
  in plaats van als kleur voor alle grote vlakken.
- Gebruik gedempt bruin voor houten borden en warmere, lichtere
  bruintinten voor papier, veldnotities, het reisdagboek en de
  tekstballonnen. Gebruik goud voor herkenbare acties en focus.
- De dag-/nachtschakelaar heeft in het nachtthema op alle pagina’s
  dezelfde donkergroene achtergrond als het kompas, met contrasterende
  zon- en maaniconen.

`--page-accent` gebruikt turquoise op Home, Over mij en Projecten en goud
op Contact. Gebruik de tekst- en actiekleuren die bij het gekozen materiaal
en thema horen. Wissel kleurrijke vlakken af
met rustige vlakken. Controleer bij iedere wijziging voldoende contrast voor
tekst, focusstaten en interactieve onderdelen; gebruik geen lichte tekst op
de lichte vlakken of donkere tekst op de donkere vlakken.

## Lettertypes

- Gebruik Cinzel (`--font-display`) voor het beeldmerk, de naam in de
  footer en grote titels.
- Gebruik Barlow (`--font-body`) voor gewone tekst en langere beschrijvingen.
- Gebruik Barlow Condensed (`--font-label`) voor navigatie, korte labels en
  technische details. Navigatie en kleine bovenlabels gebruiken hoofdletters
  en extra letterafstand.
- Gebruik duidelijke verschillen in grootte en gewicht om de hiërarchie
  zichtbaar te maken.
- De lettertypes worden lokaal geladen uit [`public/fonts/`](../public/fonts/).
  Gebruik de bestaande terugvallettertypes uit de tokens (Georgia of Arial,
  gevolgd door de passende generieke familie).
- Zorg dat tekst op alle schermformaten goed leesbaar blijft.

## Pagina's en lay-out

De website bestaat uit afzonderlijke pagina's:

- Home: het vertrekpunt van de expeditie.
- Over mij: mijn persoonlijke verhaal en vaardigheden.
- Projecten: de bestemmingen en ontdekkingen van mijn expeditie.
- Contact: het ontmoetingspunt aan het einde van de route.

- Zorg dat de pagina's visueel met elkaar verbonden zijn.
- Gebruik voor iedere pagina herkenbare elementen uit dezelfde wereld.
- Ontwerp eerst voor mobiele schermen en schaal daarna op naar tablet
  en desktop.
- Gebruik een consistente maximale breedte voor de hoofdinhoud.
- Varieer de compositie tussen pagina's, maar behoud consistente
  typografie, kleuren en afstanden.
- Geef projecten en afbeeldingen voldoende ruimte.
- Vermijd horizontaal scrollen.

### Mobiel en desktop

De breekpunten horen bij de ruimte die een component nodig heeft. De
mediaqueries in [`src/styles.css`](../src/styles.css) zijn leidend.

- **Vanaf 700 px:** merk en hoofdnavigatie staan op één rij. Op smallere
  schermen staat de navigatie onder het merk en mag ze omlopen. De intro van
  Over mij, het reisdagboek, de Home-projectselectie en Contact krijgen vanaf
  dit breekpunt twee kolommen.
- **Vanaf 850 px:** de projectenroute loopt midden tussen afwisselende
  wegwijzers en veldnotities. Daaronder staan bord en notitie in leesvolgorde
  naast een pad aan de zijkant.
- **Vanaf 900 px:** de preview en tekst in het projectdossier kunnen naast
  elkaar; op smallere schermen staan ze onder elkaar.
- **Vanaf 950 px:** de vaardighedenkaart en de geselecteerde veldnotitie
  staan naast elkaar; op kleinere schermen staat de notitie onder de kaart.
- **Home op smalle schermen en korte liggende aanraakschermen:** de actieve
  dierballon staat onder de wandelbediening en houdt rekening met de veilige
  schermranden. Op ruimere schermen volgt de ballon het dier. De route behoudt
  haar lengte als de mobiele browserbalk in- of uitschuift.

### Over mij

Bron: [`About.tsx`](../src/components/pages/About.tsx) en
[`SkillNoteAnimal.tsx`](../src/components/atoms/SkillNoteAnimal.tsx).

- Wissel bosvlakken af met rustige sectievlakken uit het gekozen thema.
  Gebruik `public/bos-voorgrond.svg` voor de silhouetten en zachte
  heuvelvormen voor de overgangen. Houd de overgang vrij van tekst.
- Laat de grote sectietitels op zichzelf staan, zonder genummerde
  bovenlabels. Gebruik Cinzel voor de titels en Barlow voor de lopende tekst.
- Centreer de introductie als geheel horizontaal en verticaal in het
  bosvlak, met evenwichtige ruimte boven en onder. Op desktop staat links de
  titel ‘Ik ben Milan’, zonder icoon, en rechts het tekstblok. Lijn beide
  verticaal op elkaar uit en laat voldoende ruimte ertussen. Stapel ze
  op kleine schermen en centreer de blokken; de lopende
  tekst blijft links uitgelijnd.
- Geef ‘Waar ik mee werk’ een lichte, papierachtige boskaart overdag en
  een gedempt groene kaart met warme rand ’s nachts. Gebruik een
  kronkelend pad, gedempt groen, oker, subtiele hoogtelijnen en rustige
  groepjes bomen, gras, rotsen en een kleine vijver. Hergebruik de dieren
  uit `public/bosdieren/` en combineer elk dier met zijn eigen voetafdruk
  en een compacte wegwijzer in plaats van een rechthoekige kaart.
- Gebruik in het dagthema een donkergroene wegwijzer voor de gekozen plek.
  Gebruik in het nachtthema warme bruine wegwijzers met lichte randen,
  een lichtere bruine vulling en dubbele gouden rand voor de selectie,
  en onderstreping bij hover en toetsenbordfocus. Behoud de afzonderlijke
  focusomlijning rond de knop. Zet
  het informatiepaneel naast de kaart op desktop en eronder op kleinere
  schermen. Gebruik dezelfde warme papiertint, licht onregelmatige rand,
  vouwlijn en subtiele vlek als bij de veldnotities op Projecten. Gebruik
  hetzelfde okerkleurige of gouden blaadje bij elke vaardigheid, op gelijke
  hoogte met de eerste regel. Geef elke vaardigheid een subtiel vlak
  overdag en een duidelijk donkerder bruin vlak ’s nachts.
- Laat na een andere dierkeuze eerst de categorienaam en vervolgens de
  vaardigheden één voor één ontstaan. Laat een kleine pen de inkt volgen
  terwijl die geleidelijk zichtbaar wordt, en na de laatste letter
  loskomen van het papier.
  Teken de blaadjes als lijnen. Schets de bestaande dierencontouren in
  dezelfde ruimte als het uiteindelijke dier en laat de originele kleuren
  daarna zacht verschijnen, onafhankelijk van de tekst. Laat geen
  lay-outverschuiving of animatie van een vorige keuze achter.
- Geef ‘Wat ik graag doe’ één doorlopend reisdagboek op de
  bosachtergrond: warm papier, fijne stippellijnen en een subtiele middenvouw
  op brede schermen. Stapel de vier bijdragen op mobiel. Gebruik de
  bestaande lijnillustraties voor wandelen, rugby en Guild Wars 2.
- Geef de bestaande transparante kookaburra-illustratie een eigen plek
  op het papier, in het nachtthema op een warmbruin papieren kaartje.
  Bevestig die visueel met een kleine, gedempt bronzen of okerkleurige
  prikbordspeld bovenaan: een verhoogd cilindervormig handvat met een
  ronde bovenkant, bredere ronde voet en zichtbaar metalen pinnetje.

## Avonturenkaart en navigatie

- Gebruik de wandeling op Home, de boskaart op Over mij en de
  projectenroute als varianten van hetzelfde kaartmotief.
- Stel de pagina's en belangrijke onderdelen voor als bestemmingen of
  herkenningspunten.
- Laat een route of pad de bestemmingen met elkaar verbinden.
- Maak duidelijk op welke pagina of bestemming de bezoeker zich bevindt.
- Voorzie daarnaast altijd een duidelijke gewone navigatie.
- Zorg dat alle pagina's rechtstreeks bereikbaar zijn.
- Maak de kaart en navigatie ook bruikbaar met een toetsenbord.
- Zorg dat de kaart de inhoud ondersteunt en niet in de weg staat.

## Illustratie van het wandelpad op Home

Bron: [`Home.tsx`](../src/components/pages/Home.tsx),
[`ForestWalk.tsx`](../src/components/organisms/ForestWalk.tsx) en
[`bosroute.svg`](../src/assets/bosroute.svg).

- Gebruik geometrische vormen en gedempte bos-, rots- en houtkleuren.
  Laat wegwijzers, het huisje en de rustplek aansluiten op de
  terreinlijnen. Houd de borden leesbaar.
- Gebruik voor dag en nacht dezelfde bosillustratie en route. Wissel
  het palet, de lucht en de verlichting, zodat dieren, pad en
  herkenningspunten bij het omschakelen op hun plaats blijven.
- Laat het beige pad eindigen aan de rand van het bergplateau.
  Het bankje staat volledig op de berggrond, met de zitting naar
  het uitzicht gericht. Gebruik kleine contactschaduwen bij de poten
  en spaarzame begroeiing.
- Houd tekstballonnen compact en leesbaar, zonder bovenlabels of lege
  ruimte boven de titel. Laat ze zacht verschijnen of vervagen. Vermijd waar
  mogelijk overlap met het pad, dieren en wegwijzers; volg voor plaatsing de
  afspraken onder ‘Mobiel en desktop’.

## Rondvliegende vogels

Bron: [`ForestBirds.tsx`](../src/components/organisms/ForestBirds.tsx),
[`overlookBirdMotion.ts`](../src/lib/overlookBirdMotion.ts) en
[`kookaburra_animatie.svg`](../src/assets/kookaburra_animatie.svg).

- Laat de vogels alleen binnen de bosillustratie op Home vliegen.
- Gebruik `src/assets/kookaburra_animatie.svg` ook voor de kookaburra’s die
  op het bankje landen. Behoud kleuren, vormen en grootte; pas alleen
  de houding van lichaam, vleugels, staart en poten aan.
- Laat vogels van links, rechts en schuin komen, met verschillende gebogen
  routes, snelheden, hoogtes en timing; laat ze buiten beeld verdwijnen en
  later terugkeren.
- Gebruik transform-animaties en een beperkt aantal vogels voor goede
  prestaties op mobiel en desktop.
- Laat twee kookaburra’s pas na het zitten vanuit hun actuele
  vluchtpositie vertrekken. Geef ze elk een plek op de bovenrand van
  de rugleuning. Laat ze bij het opstaan in verschillende richtingen
  wegvliegen en aansluiten op hun gewone vlucht.
- Zorg dat ze tekst, navigatie en knoppen niet hinderen.
- Maak de vogelanimatie decoratief en klikdoorlatend. Verberg de vogels bij
  `prefers-reduced-motion`.
- Zorg dat de animatie ook op mobiele schermen goed werkt.
- Als er geen geschikte afbeelding van mijn vogel beschikbaar is, meld
  dit en verzin zijn uiterlijk niet.

## Componenten

Alle componenten moeten passen bij dezelfde visuele wereld. Dit geldt
ook voor kleine en herbruikbare onderdelen.

### Navigatie

[`Layout.tsx`](../src/components/templates/Layout.tsx) deelt de hoofdnavigatie
over de vier pagina’s en de footer over Over mij, Projecten en Contact.
`aria-current="page"` markeert de huidige link met turquoise tekst en een
onderrand. De [dag-/nachtschakelaar](../src/components/atoms/TrailControls.tsx)
staat in de navigatie en blijft op Home bij het kompas bereikbaar zodra de
header uit beeld is. [`theme-init.js`](../src/theme-init.js) kiest vóór de
eerste weergave de opgeslagen voorkeur of het systeemthema.

- Geef de navigatie een vormgeving die past bij een avonturenkaart
  of reislogboek.
- Maak de huidige pagina duidelijk herkenbaar.
- Zorg dat navigatieopties altijd gemakkelijk te vinden zijn.

### Knoppen en links

- Gebruik links voor navigatie en knoppen voor acties, ook als een knop
  visueel de bestaande `.text-link`-stijl gebruikt.
- Gebruik een herkenbare stijl die past bij het thema van de wereld.
- Maak primaire en secundaire acties duidelijk van elkaar te
  onderscheiden.
- Voorzie zichtbare stijlen voor hover, focus en actieve elementen.
- Geef aanklikbare dieren op Home en het bankje bij hover dezelfde zachte
  goudkleurige gloed. Gebruik voor toetsenbordfocus een aparte, dunne
  zachtgouden omlijning met `:focus-visible`. Laat na een muisklik of
  aanraking geen focusrand achter.
- Zorg dat links duidelijk maken waar ze naartoe leiden.

### Projecten

Bron: [`ProjectsPage.tsx`](../src/components/pages/ProjectsPage.tsx),
[`ProjectEntry.tsx`](../src/components/molecules/ProjectEntry.tsx),
[`ProjectCard.tsx`](../src/components/molecules/ProjectCard.tsx) voor Home en
[`GithubProjects.tsx`](../src/components/organisms/GithubProjects.tsx).

- Centreer de introductietitel in een bosvlak
  met het bestaande `public/bos-voorgrond.svg`. Gebruik golvende
  overgangen naar de hoofdroute (zandkleurig overdag, grijsbruin ’s nachts)
  en het GitHub-gedeelte in de gedeelde boskleur.
- Geef de belangrijkste projecten meer ruimte dan de repositories. Gebruik
  een kronkelend pad met houten wegwijzers, bestaande dieren, bijpassende
  voetafdrukken en bescheiden gras en stenen. Wissel wegwijzers en
  veldnotities op brede schermen af; stapel ze op kleinere schermen in
  leesvolgorde. Houd ook lange projectnamen volledig leesbaar.
- Geef veldnotities warm, licht verweerd papier met een subtiel
  onregelmatige rand, een vouwlijn en een lichte vlek. Laat de vorm en
  details licht variëren en houd de tekst, technologieën en acties vrij.
  Toon op de route alleen bruikbare projectbeelden; gebruik er geen grote
  lege afbeeldingsvakken.
- Gebruik op Home klikbare kaartjes voor de projectselectie. Geef elk
  project op de projectenroute een herkenbare knop ‘Bekijk dossier’ en
  onderscheid die van externe links. Geef het dossier dezelfde warme,
  licht verweerde papierstijl als de veldnotities. Houd de sluitknop
  zichtbaar tijdens intern scrollen, stapel preview en tekst op kleine
  schermen en zet ze naast elkaar waar voldoende ruimte is.
- Geef ‘Meer op GitHub’ de uitstraling van een houten infobord. Prik de
  kleinere notities met hetzelfde bronzen speldontwerp als bij het
  reisdagboek vast. Gebruik hetzelfde verweerde papier als voor de
  veldnotities. Geef het bord twee houten poten op een subtiele strook
  bosgrond met gras en steentjes. Laat de bestaande kookaburra rechts op
  de bovenrand rusten, met de poot op het hout en zonder overlap met
  titel of kaartjes.
- Houd de laad-, lege en foutstatus van het GitHub-bord herkenbaar van
  elkaar. Laat de link naar het GitHub-profiel ook bij uitval staan.

### Contact

Bron: [`Contact.tsx`](../src/components/pages/Contact.tsx).

- Zet de uitnodiging op brede schermen links en het houten infobord
  rechts. Stapel beide op kleine schermen. Behoud de
  bosachtergrond en de golvende overgang naar de gedeelde footer.
- Prik de papieren contactkaartjes met dezelfde bronzen speld als
  op het GitHub-bord vast. Geef het hele kaartje een subtiele hoverstaat
  en een zichtbare goudkleurige toetsenbordfocus.
- Zet de twee houten poten en het bestaande konijn op dezelfde subtiele
  bosgrond met grassprietjes en steentjes. Houd het konijn naast het
  bord, vrij van tekst en links.

### Informatievlakken en dialoogvensters

- Hergebruik [`ProjectDetailsDialog.tsx`](../src/components/organisms/ProjectDetailsDialog.tsx)
  op Home en Projecten. Houd toetsenbordfocus in het open dossier en geef
  die bij sluiten terug aan de knop die het dossier opende. Escape sluit
  eerst de vergrote afbeelding als die openstaat.
- Laat informatievlakken aansluiten bij de sfeer van een reislogboek,
  kaart of avonturenverslag.
- Zorg dat tekst altijd voldoende contrast en ruimte heeft.
- Zorg dat dialoogvensters met een toetsenbord bedienbaar zijn.

### Kleine onderdelen

- Geef ook labels, iconen, scheidingslijnen en laadindicatoren een
  consistente vormgeving die bij de wereld past.
- Gebruik decoratieve elementen alleen wanneer ze de inhoud en de
  sfeer ondersteunen.

### Afbeeldingen en placeholders

- Gebruik [`PortfolioImage.tsx`](../src/components/atoms/PortfolioImage.tsx)
  voor ontbrekende of onbereikbare beelden waar
  het beeldvak deel uitmaakt van de lay-out, zoals de projectselectie op
  Home. Het gedeelde dossier gebruikt één thema-afhankelijke placeholder met
  bossilhouetten als er geen bruikbare beelden zijn. Laat het beeldvak op
  de vaste projectenroute in dat geval weg.
- Gebruik in het dossier een grote, vergrootbare preview. Toon
  pijlen, miniaturen en een beeldteller alleen bij meerdere afbeeldingen.
  Markeer de geselecteerde miniatuur duidelijk.
- Geef de placeholder een avontuurlijke vormgeving die past bij de
  visuele identiteit van het portfolio.
- Gebruik bijvoorbeeld een eenvoudige kaarttextuur, een herkenningspunt
  of een kader geïnspireerd op een reislogboek.
- Maak de placeholder visueel rustig, zodat hij de inhoud ondersteunt.
- Zorg dat de afmetingen passen bij de afbeelding die hij vervangt.
- Reserveer vooraf dezelfde beeldverhouding voor de afbeelding en de
  placeholder, zodat laden of een fout de lay-out niet verschuift.
- Maak inhoudelijke placeholders toegankelijk en verberg decoratieve
  placeholders voor hulptechnologie.
- Verzin geen uiterlijk voor mijn vogel als de afbeelding ontbreekt.

## Animaties en interactie

[`ForestWalk.tsx`](../src/components/organisms/ForestWalk.tsx) en
[`journeyProgress.ts`](../src/lib/journeyProgress.ts) zijn de bron voor de
scrollgestuurde wandeling.

- Gebruik animaties om het gevoel te versterken dat de bezoeker door
  een levende wereld reist.
- Op Home volgen de wandelaar, camera, voetsporen en vertelballonnen de
  werkelijke scrollpositie. Behoud één gedeelde scroll-update voor wandelaar
  en camera. Voeg geen tweede uitloop toe aan native
  scrollinput. De kaart op Over mij en de route op Projecten blijven
  statisch; bij een andere dierkeuze bewegen alleen tekst en illustraties
  in het vaardigheidspaneel.
- Laat de wandelaar naar de zitting lopen en achter de voorste rugleuning
  gaan zitten. Toon de slotballon pas zodra hij zit. Bij gestuurd vertrek
  staat hij eerst op; bij native terugscrollen sluit hij meteen aan op het
  pad op de nieuwe scrollpositie.
- Maak animaties vloeiend en passend bij de sfeer.
- Zorg dat animaties de website niet onnodig traag maken.
- Respecteer `prefers-reduced-motion` en bied een duidelijk stilstaand
  alternatief.
- Zorg dat inhoud en navigatie altijd bereikbaar blijven.

## Rugby

Rugby heeft een eigen bijdrage met lijnillustratie in het reisdagboek op
Over mij. RugbyPulse komt terug in de wandeling en op Projecten.

## Toegankelijkheid

- Gebruik semantische HTML.
- Zorg dat alle interactieve onderdelen met een toetsenbord bedienbaar
  zijn.
- Voorzie een duidelijk zichtbare focusstaat en houd selectie ook
  herkenbaar via een rand, onderstreping of andere vormverandering.
- Richt op minstens 4,5:1 tekstcontrast en toets in beide thema’s op
  320 px en desktop, bij 200% browserzoom en met het toetsenbord.
- Gebruik alternatieve tekst voor afbeeldingen wanneer die inhoud
  toevoegen.
- Verberg puur decoratieve elementen, zoals rondvliegende vogels, voor
  hulptechnologie.
- Laat belangrijke informatie niet uitsluitend via animatie zien.

## Beeldmateriaal

- Hergebruik de bestaande kookaburra-illustraties voor het reisdagboek,
  het GitHub-bord en de animatie op Home.
- Zorg dat het portfolio duidelijk een persoonlijk fanproject is en
  niet wordt voorgesteld als een officieel Guild Wars 2-product.
- Als benodigde afbeeldingen ontbreken, meld dit en verzin geen details.

## Toon en inhoud

- Schrijf duidelijk, persoonlijk en professioneel.
- Vermijd algemene marketingtaal en generieke AI-teksten.
- Verzin geen informatie over mijn ervaring, vaardigheden of projecten.
- Volg [content.md](content.md) voor inhoud, schrijfstijl en beeldcredits.
