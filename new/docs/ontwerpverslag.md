# Van veld tot avontuur — ontwerpverslag

**Milan Martens · Individuele UI/UX-opdracht**

## 1. Voor wie maakte ik mijn portfolio?

Voor deze opdracht ontwierp en bouwde ik een persoonlijke website. Ik wil dat
een recruiter snel ziet wat ik al gemaakt heb, wat mijn eigen bijdrage was en
hoe die me kan bereiken. De belangrijkste taak is daarom: een project openen,
mijn bijdrage terugvinden en daarna mijn cv of contactgegevens vinden.

![De echte Home-pagina met wandelaar, boxer, dierhaltes, wegwijzers en de hoofdnavigatie](beelden/home-huidige-build.png)

_Home, vastgelegd in de huidige lokale productiebuild._

Ik wandel graag en verken graag nieuwe plekken. Daarom begint mijn portfolio
op een bospad. Bezoekers volgen al scrollend de wandelaar en zijn boxer. Bij
de dieren verschijnen korte ballonnetjes over mij, mijn vaardigheden en mijn
werk. Wie meteen een project zoekt, kan via de navigatie rechtstreeks naar
Projecten. Hetzelfde pad krijgt daar een andere rol: houten wegwijzers en
papieren veldnotities maken van elk project een halte.

![Projecten als haltes langs een pad, met onderaan het GitHub-bord](beelden/projecten-route.png)

_Projecten in een eerdere opname; de route en het GitHub-bord zijn ook in de
huidige code terug te vinden._

## 2. Welke richtingen verkende ik met AI?

Voor de vaardigheden op **Over mij** kan ik drie verschillende uitwerkingen
naast elkaar zetten. De OpenCode-sessie _Persoonlijkere tekst voor About Me_
documenteert de overgang van de bestaande indeling naar het wandelpad en de
interactieve kaart, inclusief de opdrachten waarmee ik ze bijstuurde.

| 1. Statisch kolommenoverzicht                                                                             | 2. Vaardigheden langs een pad                                                                                                            | 3. Interactieve boskaart                                                                                                                              |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| [![Drie statische kolommen met vaardigheidslabels](beelden/over-mij-voor.png)](beelden/over-mij-voor.png) | [![Afwisselende kaarten langs een verticale route](beelden/over-mij-tijdlijn.png)](beelden/over-mij-tijdlijn.png)                        | [![Boskaart met zes dieren en één vaardigheidspaneel](beelden/over-mij-kaart.png)](beelden/over-mij-kaart.png)                                        |
| Alles is in één oogopslag beschikbaar, maar het overzicht heeft weinig te maken met de wandeling.         | De dieren en voetafdrukken geven elke groep een plek. Alle vaardigheden blijven zichtbaar, maar het geheel vraagt meer verticale ruimte. | De kaart hergebruikt de dieren van Home en toont één groep tegelijk. De eerste groep staat al open; voor de overige groepen moet je een halte kiezen. |

Ik koos de kaart omdat het pad en de dieren nu ook bepalen hoe je de
vaardigheden verkent. De prijs van die compactere indeling is een extra klik.
De gewone categorienamen en de link naar Projecten helpen om de kaart ook
doelgericht te gebruiken.

Voor de **site als geheel** toont de geschiedenis een eerste briefing die rugby
en Guild Wars 2 combineerde, een uitgewerkte optionele rondleiding met een
commander, en de scrollgestuurde wandeling met dierhaltes. Ik heb zelf gevraagd
de aparte gids en rondleiding te verwijderen. De wandeling bleef als onderdeel
van Home bestaan en overgangen naar de andere pagina’s bleven vindbaar via de
navigatie. Een screenshot van de commander en een vergelijkbaar totaalbeeld
van de eerste richting ontbreken. De drie beelden hierboven bewijzen
varianten van één sectie. Als de opdracht drie afzonderlijke concepten voor de
hele site bedoelt, moet ik bevestigen of de gevonden geschiedenis volstaat of
aanvullende vergelijkbare beelden maken. Een eerlijke aanvullende verkenning
zou dezelfde echte projecten en contacttaak uitwerken als een direct
projectoverzicht, een redactioneel reisdagboek en een interactieve bosroute.

## 3. Welke keuzes maakte ik zelf?

**Ik maakte van de vaardighedenkaart één zelfstandig onderdeel.** Eerst vroeg
ik om een interactief paneel én een volledig overzicht eronder. Daarna zag ik
dat dezelfde informatie dubbel stond en dat de grote kaartjes los op de kaart
leken te liggen. Ik vroeg het overzicht weg te halen en de categorieën als
kleine wegwijzers in het landschap te verwerken.

| Voor: kaart én overzicht                                                                                                                                       | Na: kaart met één paneel                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [![Boskaart met grote knoppen en het overzicht Alle vaardigheden eronder](beelden/over-mij-kaart-met-overzicht.png)](beelden/over-mij-kaart-met-overzicht.png) | [![Boskaart met geïntegreerde wegwijzers en een notitiepaneel](beelden/over-mij-kaart.png)](beelden/over-mij-kaart.png) |

**Ik wilde mezelf breder voorstellen dan via back-endontwikkeling.** Ik vroeg
om ‘Ik ben Milan’ en om concreet te vertellen dat ik graag met computers werk,
wil begrijpen waarom iets niet werkt en graag onbekende wandelroutes uitprobeer.
Ik stuurde ook de Home-ballonnen bij naar korte teksten in de ik-vorm zonder
genummerde labels. Zo vertelt de route iets over mijn interesses, terwijl de
projectdossiers laten zien wat ik daadwerkelijk gedaan heb.

**Ik gaf cv en e-mail een plek bij Contact.** Eerst stonden vooral LinkedIn en
GitHub op die pagina. Ik leverde mijn e-mailadres aan en vroeg mijn bestaande
cv over te nemen. Toen het nieuwe bord te veel hoogte innam, vroeg ik om het
compacter te maken met behoud van de houten stijl en aanklikbare kaartjes.

| Voor: LinkedIn en GitHub                                                                                            | Latere versie: ook e-mail en cv                                                                 |
| ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [![Contactpagina met bruine achtergrond en twee profielopties](beelden/contact-voor.png)](beelden/contact-voor.png) | [![Houten contactbord met vier opties](beelden/contact-met-cv.png)](beelden/contact-met-cv.png) |

## 4. Wat liep mis en hoe loste ik dat op?

**De wandeling haperde of liep achter op mijn scroll.** Ik meldde dat het zowel
bij zelf scrollen als bij het aanklikken van dieren gebeurde. In _Gids en
rondleiding verwijderen_ werd vastgesteld dat scroll- en herberekeningsupdates
de scène los van elkaar konden bijwerken. Daarna werden camera en wandelaar in
één browserframe-update samengebracht. Een latere sessie liet de werkelijke
scrollpositie direct volgen, zodat kleine bewegingen niet wegvallen door een
tweede demping. In de gesprekken werden gesimuleerde touchpadbewegingen
gecontroleerd; een fysiek touchpad was daar niet beschikbaar. De Home-opname
hierboven toont de scène. Voor het bewegingsprobleem zelf is geen opname
gevonden.

**Een vroeg projectdossier had geen bruikbaar projectbeeld.** Het dossier van
Feest op Tafel toonde eerst een neutrale melding. Ik had gevraagd om één grote
foto met miniaturen voor extra beelden, zoals in een productgalerij. Nu kan ik
echte screenshots toevoegen en blijft de placeholder beschikbaar voor een
ontbrekend beeld. Voor de cover vroeg ik een betere uitsnede zodat de
voornaamste inhoud zichtbaar blijft.

| Voor: geen projectbeeld                                                                                                                       | Huidige lokale build: echte beelden en miniaturen                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [![Dossier Feest op Tafel met melding Nog geen projectbeeld beschikbaar](beelden/dossier-zonder-beeld.png)](beelden/dossier-zonder-beeld.png) | [![Dossier Feest op Tafel met preview en galerij](beelden/dossier-huidige-build.png)](beelden/dossier-huidige-build.png) |

Op de cover van Feest op Tafel zijn cijfers en een reviewscore zichtbaar.
Het beeld toont dat ze in de projectinterface staan; het bevestigt hun
herkomst niet. Ik moet bij de projectgroep nagaan of het echte gegevens
zijn en anders een beeld zonder onbevestigde cijfers kiezen.

## Controle vóór indiening

De controle hieronder geldt voor de lokale productiebuild. Alle 18 Vitest-tests,
de productiebuild, ESLint en Prettier slaagden. De browsermetingen zijn
technische controles, geen gebruikerstest.

| Criterium                                                 | Vaststelling en controle                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Nog te doen                                                                                                                                                                                                    |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Richting en inhoud (10 pt)                                | Vier directe bestemmingen, zeven projectbijdragen en een duidelijk contactpunt. De herkomst van de openbare projectcaptures en Giro-grafieken staat nu in [het inhoudsplan](../.agents/content.md). De e-maillink bevat het opgegeven adres, de profielkaarten verwijzen naar de bestaande profielen en de lokale cv-link levert een PDF (HTTP 200).                                                                                                                                                                                                                                                                                                                        | Bevestig de actualiteit van het cv, de credits en publicatierechten, en de cijfers en reviewscore op de cover van Feest op Tafel. Lever aanvullende beelden aan voor RugbyPulse, KVV Rauw en de hackathondemo. |
| Visuele kwaliteit en design system (15 pt)                | De bestaande bosroute, houten borden, papieren notities en typografie blijven behouden. `src/styles.css` deelt nu een spacingschaal, paginarand, klikzone en focusdikte. Papier- en actiekleuren op projectnotities zijn aangescherpt na contrastmetingen.                                                                                                                                                                                                                                                                                                                                                                                                                  | Houd bij nieuwe componenten de gedeelde tokens aan.                                                                                                                                                            |
| Interactie en toestanden (15 pt, samen met bruikbaarheid) | In Edge: themawissel met behoud na herladen, dossier openen/sluiten met focusherstel, galerij met pijltjestoets en vergrootstand, en selectie op de vaardighedenkaart. Met gewone beweging: zes dierhaltes, Home-dossier, bankje, kompas en wielscroll op 320 en 1440 px, plus gesimuleerde touch op 320 px. De stilstaande versie is apart geopend. GitHub gaf live HTTP 200 voor beide bronnen en toonde resultaten; leeg, gedeeltelijke uitval en volledige fout zijn gecontroleerd met gesimuleerde responsen.                                                                                                                                                          | Test de wandeling op een fysiek touchpad en een echte telefoon. Herhaal de belangrijkste taken op de gepubliceerde versie.                                                                                     |
| Responsive en toegankelijkheid                            | In Edge op 320, 768 en 1440 CSS-pixels waren de vier routes in beide thema’s bruikbaar zonder documentbrede horizontale overflow. Navigatie, dossierknoppen en andere zichtbare HTML-links en -knoppen op de hoofdpagina’s maten minstens 44 × 44 CSS-pixels; de SVG-haltes kregen aanvullende niet-meeschalende klikzones. Chromium draaide ook op **echte browserzoom van 200%**: vier routes, beide thema’s. Automatische contrastcontrole en pixelsteekproeven op achtergronden gaven na de verbeteringen geen resterende teksttreffers onder 4,5:1 binnen de gemeten paginaweergaven. De zes actieve Home-ballonnen maten minimaal 7,25:1 overdag en 5,76:1 ’s nachts. | De contraststeekproeven zijn geen volledige audit van alle SVG-tekst, focusranden en overgangsframes. Controleer die op de uiteindelijke publicatie en bij echte bediening.                                    |
| Rendering                                                 | **Opgelost voor kerninhoud.** De vier bestanden in `dist` bevatten HTML in `#root` met onder meer paginatitels, Home-tekst, vaardigheden, zeven vaste projecten en contactlinks. Bekeken in de productie-HTML en met JavaScript uit. Met JavaScript neemt React dezelfde inhoud over; bovenstaande interacties zijn in de productiebuild uitgevoerd.                                                                                                                                                                                                                                                                                                                        | Aanvullende GitHub-resultaten en interactieve onderdelen blijven afhankelijk van JavaScript. Publiceer de volledige `dist`-map.                                                                                |
| Keuzes en proces (10 pt)                                  | De bestaande beelden en gesprekshistorie onderbouwen de keuzes rond de kaart, contact en wandeling. Het extra navigeren op de vaardighedenkaart is nog niet door gebruikers getest.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Bevestig bij de docent of drie varianten van één sectie voldoen als drie ontwerprichtingen. Vul zo nodig bewijs van concepten voor de hele site aan. Voer de gebruikerstest hieronder uit.                     |
| Indiening                                                 | [MilanMartens/milan-eportfolio](https://github.com/MilanMartens/milan-eportfolio) is de bevestigde doelrepository. Het [oorspronkelijke portfolio](https://milanmartens.github.io/milan-eportfolio/) blijft op de bestaande URL. De nieuwe versie is voorbereid onder `new/`; de beoogde URL `https://milanmartens.github.io/milan-eportfolio/new/` is nog niet gepubliceerd.                                                                                                                                                                                                                                                                                               | Publiceer pas na goedkeuring. Open beide versies incognito en controleer dat de docent de nieuwe versie en de repository kan openen.                                                                           |

Aanvullend gecontroleerd: de vier routes en de cv-PDF werken onder een
lokale submap. De GitHub-laadmelding was zichtbaar terwijl de test de respons
tegenhield. Hover verandert de vaardighedenknoppen, dossierknoppen en
contactkaarten in beide thema’s. De galerij verbergt de navigatie bij één
bruikbaar beeld; daarvoor is geen uitgeschakelde knop nodig.
Het openbare GitHub-profiel gaf HTTP 200. LinkedIn weigerde de automatische
controle (HTTP 999); open die profiellink nog zelf vanuit de gepubliceerde site.
De mailto-bestemming is gecontroleerd zonder een bericht te versturen.

### Gebruikerstest — nog uit te voeren

Laat één of twee mensen op Home beginnen en geef ze deze taak: _‘Zoek een
project en vertel wat ik eraan heb gedaan. Vind daarna mijn cv.’_ Geef geen
aanwijzingen. Noteer de gekozen route, waar iemand twijfelt en of die het cv
zelf vindt. Vraag eventueel daarna waar ze een specifieke vaardigheid zouden
zoeken. Er zijn geen testresultaten of gebruikersreacties teruggevonden.

## Gebruikte AI

- **OpenCode — OpenAI GPT-6.1 Terra:** eerste bouwsessie _Persoonlijk
  e-portfolio met GitHub-projecten_, met de eerste visuele richting,
  GitHub-projecten en de commander-rondleiding.
- **OpenCode — OpenAI GPT-6.2 Sol:** onder meer iteraties aan de wandeling,
  vaardighedenkaart, nachtthema, dossiers, contactpagina en controles. Ook
  gebruikt om dit verslag en de inhoudsdocumentatie samen te stellen en de
  lokale build te controleren.
- **Anime.js** was een genoemde inspiratiebron voor scrollanimatie; de
  huidige wandeling gebruikt GSAP. Andere AI-tools, modellen of makers van
  specifieke beelden zijn niet bevestigd in het beschikbare materiaal.
