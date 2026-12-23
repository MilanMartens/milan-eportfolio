# Inhoudsplan — Milan Martens

Mijn portfolio is in de eerste plaats bedoeld voor recruiters en potentiële
werkgevers. Zij moeten snel kunnen zien wie ik ben, één relevant project kunnen
openen, mijn bijdrage kunnen benoemen en mijn cv of contactgegevens kunnen
vinden. De boswandeling geeft bezoekers die meer tijd hebben een persoonlijke
kennismaking. Via de navigatie kunnen ze direct naar hun bestemming.

## Sitemap en kernboodschap

De navigatie volgt **Home → Over mij → Projecten → Contact**: eerst kennismaken,
dan zien waar ik mee werk, vervolgens mijn werk bekijken en contact opnemen.
Deze volgorde is een voorstel voor de leesroute; elke pagina is rechtstreeks
bereikbaar en de navigatie staat op alle vier.

| Pagina / sectie in volgorde                                 | Voor wie en met welk doel?                                   | Kernboodschap en vervolg                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home (`/`) — boswandeling**                               | Eerste bezoekers die mijn verhaal willen ontdekken.          | Ik studeer Toegepaste Informatica, zoek graag uit hoe dingen werken en toon voorbeelden van mijn werk. Zes dierhaltes: kennismaking, interesses, vaardigheden, webapps, andere projecten, contact. De vos biedt Feest op Tafel en RugbyPulse aan; de uil verwijst naar alle projecten. Het bankje sluit de route af; het kompas brengt je terug naar het begin. |
| **Over mij (`over/`) — Ik ben Milan**                       | Recruiters die mijn motivatie willen begrijpen.              | Ik werk graag met computers en wil begrijpen waarom iets werkt of vastloopt. Ik blijf graag bijleren.                                                                                                                                                                                                                                                           |
| **Over mij — Waar ik mee werk**                             | Bezoekers die gericht een technologie of vaardigheid zoeken. | Zes categorieën op een kaart, met Programmeertalen standaard zichtbaar. De andere zijn Frameworks en web, Databanken, Tools, Data en analyse, en Ontwerp en samenwerking. Via ‘Bekijk wat ik ermee maak’ kan de bezoeker voorbeelden bekijken.                                                                                                                  |
| **Over mij — Wat ik graag doe → Verder kijken?**            | Wie ook de persoon achter het werk wil leren kennen.         | Wandelen, rugby, Guild Wars 2 en mijn totemnaam ‘Competitieve Kookaburra’ geven context aan het ontwerp. Het reisdagboek wordt gevolgd door links naar Projecten en Contact.                                                                                                                                                                                    |
| **Projecten (`projecten/`) — Mijn belangrijkste projecten** | Recruiters die willen beoordelen wat ik al heb gedaan.       | Per halte: wat het project doet, mijn bijdrage, gebruikte technologieën en een dossier met beeld en extra uitleg. Open een demo, code of verslag wanneer die link beschikbaar is.                                                                                                                                                                               |
| **Projecten — Meer op GitHub**                              | Technische bezoekers die meer openbare code willen zien.     | Aanvullende recente repositories en overige eigen repositories met sterren, zonder dubbels met de hoofdroute. GitHub levert namen, talen en beschrijvingen; de vaste projectselectie blijft het belangrijkste.                                                                                                                                                  |
| **Contact (`contact/`) — Even kennismaken?**                | Wie mij wil contacteren of mijn cv zoekt.                    | Open mijn e-maillink of cv, stuur me een bericht via LinkedIn of bekijk mijn werk op GitHub. De opties staan samen op één bord.                                                                                                                                                                                                                                 |
| **Footer (Over mij, Projecten, Contact)**                   | Wie aan het einde van een pagina verder wil.                 | Mijn naam, ‘Gebouwd met nieuwsgierigheid en teamwork’ en links naar GitHub en LinkedIn.                                                                                                                                                                                                                                                                         |

### Vaste projecten in de huidige volgorde

| Project                             | Mijn bijdrage zoals opgenomen in de site                         |
| ----------------------------------- | ---------------------------------------------------------------- |
| Feest op Tafel                      | Stripe-betalingen, een maileditor en CRUD-pagina’s.              |
| RugbyPulse                          | Back-endfunctionaliteit en databronnen koppelen aan dashboards.  |
| KVV Rauw — Spelersmanagementsysteem | Use cases, kernentiteiten en functionele prioriteiten.           |
| Hack The Future Hackathon           | In groep: eventflow, integratietests en technische presentatie.  |
| Gaz-Planché                         | Front-end, contentstructuur en oplevering.                       |
| Giro d’Italia — Data Analyse        | Scraping, data cleaning en visualisaties.                        |
| Terra Primordia                     | Technische basis, functionaliteit en afwerking van de interface. |

De precieze beschrijvingen, links, vaardigheden en beeldbestanden staan in
[`src/data/content.ts`](../src/data/content.ts). De teksten van de pagina’s en
de dierhaltes staan in [`src/components/pages/`](../src/components/pages/).
De kerninhoud, vaste projectinformatie en contactlinks staan al in de
productie-HTML. De wandeling, dossiers, vaardigheidsselectie en aanvullende
GitHub-resultaten komen met JavaScript tot leven.

## Ontbrekende inhoud en bevestigingen

| Wat                                                                                                               | Wie levert aan of controleert?                                                                                  |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Aanvullend dashboardbeeld voor RugbyPulse, achter login. Er is al een cover.                                      | Ik, eventueel samen met de projectgroep; gebruik een beeld dat openbaar mag zijn, zonder echte spelersgegevens. |
| Aanvullend prototype of UML-datamodel voor KVV Rauw. Er staat al een use-casediagram.                             | Ik of mijn projectgroep; controleer toestemming voor gedeeld materiaal.                                         |
| Aanvullend beeld van de hackathondemo of proof-of-concept. Er staat al een presentatiebeeld.                      | Ik of mijn hackathonteam.                                                                                       |
| Maker, herkomst en publicatierechten van projectbeelden, presentatiefoto en illustraties die ik niet zelf maakte. | Ik vul credits aan per bestand, zo nodig met de maker of projectgroep.                                          |
| Herkomst van cijfers en reviewscore op de cover van Feest op Tafel.                                               | Ik bevestig ze met de projectgroep of kies een beeld zonder die cijfers.                                        |
| Actualiteit van cv en contactlinks, plus definitieve publieke site-URL en repositorylink voor de docent.          | Ik controleer de gepubliceerde versie en de toegang voor de docent.                                             |

## Bronnen en credits

- [Oorspronkelijk portfolio](https://milanmartens.github.io/milan-eportfolio/):
  historische bron voor het kookaburra-logo, het huidige cv en eerdere
  portfolio-inhoud volgens de projectdocumentatie.
- Projectteksten volgen de huidige site en mijn aangeleverde projectinformatie.
  Beeldbestanden staan in [`public/`](../public/) en zijn per project gekoppeld in
  `src/data/content.ts`. Dat bevestigt de bestandsbron; makerschap is niet voor
  elk beeld gedocumenteerd.
- De landingsbeelden van RugbyPulse, Gaz-Planché en Terra Primordia zijn
  schermafbeeldingen van de publieke projectlinks uit `src/data/content.ts`.
  De Giro-grafieken komen uit de map `vragen/grafieken/Giro D'italia` in de
  [gekoppelde projectrepository](https://github.com/MilanMartens/Datascience-Project).
  Deze herkomst bevestigt op zichzelf geen individuele makerscredits.
- Ik heb in de OpenCode-geschiedenis aangegeven dat ik de geanimeerde
  kookaburra-SVG zelf maakte. De huidige versie staat in
  [`src/assets/kookaburra_animatie.svg`](../src/assets/kookaburra_animatie.svg).
  Voor de overige dieren en het landschap zijn de lokale bestanden bekend,
  maar de herkomst per illustratie moet ik nog bevestigen.
- Cinzel, Barlow en Barlow Condensed worden lokaal geladen; de bijbehorende
  OFL-licentiebestanden staan in [`public/fonts/`](../public/fonts/).
- De dynamische repositoryteksten komen van de openbare GitHub API. Guild
  Wars 2 is inspiratie voor het concept; een officiële technische
  integratie maakt geen deel uit van de huidige site.
