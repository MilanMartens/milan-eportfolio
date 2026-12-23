import { useState, type CSSProperties } from 'react';
import { skillGroups, type SkillGroup } from '../../data/content';
import { pageHref } from '../../lib/navigation';
import { LandscapeHill } from '../atoms/LandscapeHill';
import { PortfolioImage } from '../atoms/PortfolioImage';
import { SkillNoteAnimal } from '../atoms/SkillNoteAnimal';
import { skillTrailAnimals } from '../../data/skillTrailAnimals';

function Bird(): React.JSX.Element {
  return (
    <figure className="bird">
      <PortfolioImage
        src="../kookaburra.svg"
        alt="Kookaburra-logo uit Milans oorspronkelijke portfolio"
        aspectRatio="658 / 784"
      />
      <figcaption>
        DE COMPETITIEVE KOOKABURRA <span> / </span> MIJN PERSOONLIJKE TINTJE
      </figcaption>
    </figure>
  );
}

function AboutIcon({
  path,
  pathLength,
}: {
  path: string;
  pathLength?: number;
}): React.JSX.Element {
  return (
    <svg
      className="about-icon"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} pathLength={pathLength} />
    </svg>
  );
}

function inkStep(letter: string): number {
  if (letter === ' ') return 27;
  return /[ilI1.,]/.test(letter) ? 18 : 24;
}

function inkDuration(text: string): number {
  return [...text].reduce(
    (duration: number, letter: string): number => duration + inkStep(letter),
    0,
  );
}

function WrittenText({
  text,
  delay,
  liftPen = false,
}: {
  text: string;
  delay: number;
  liftPen?: boolean;
}): React.JSX.Element {
  const words: string[] = text.split(' ');
  let next: number = delay;
  const strokes: { letter: string; start: number; duration: number }[][] = [];
  for (const word of words) {
    const wordStrokes: (typeof strokes)[number] = [];
    for (const letter of word) {
      const duration: number = inkStep(letter);
      wordStrokes.push({ letter, start: next, duration });
      next += duration;
    }
    strokes.push(wordStrokes);
    next += inkStep(' ');
  }

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {strokes.map((word, wordIndex: number) => (
          <span key={wordIndex}>
            {wordIndex > 0 && ' '}
            <span className="skills-ink-word">
              {word.map(({ letter, start, duration }, index: number) => (
                <span
                  className="skills-ink-letter"
                  key={index}
                  data-lift={
                    (liftPen &&
                      wordIndex === strokes.length - 1 &&
                      index === word.length - 1) ||
                    undefined
                  }
                  style={
                    {
                      '--ink-start': `${start}ms`,
                      '--ink-duration': `${duration}ms`,
                    } as CSSProperties
                  }
                >
                  <span>{letter}</span>
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

function SkillList({
  group,
  animate,
}: {
  group: SkillGroup;
  animate: boolean;
}): React.JSX.Element {
  const starts: number[] = [];
  let delay: number = inkDuration(group.title) + 115;
  for (const skill of group.skills) {
    starts.push(delay);
    delay += inkDuration(skill) + 110;
  }

  return (
    <ul className="skills-items" role="list">
      {group.skills.map((skill: string, index: number): React.JSX.Element => {
        const start: number = starts[index];
        return (
          <li key={skill}>
            <span
              className="skills-ink-leaf"
              style={animate ? { animationDelay: `${start}ms` } : undefined}
            >
              <AboutIcon
                path="M8 23C2 12 14 6 27 5c0 13-7 24-19 18Zm-3 5 15-15"
                pathLength={1}
              />
            </span>
            <span>
              {animate ? (
                <WrittenText
                  text={skill}
                  delay={start + 75}
                  liftPen={index === group.skills.length - 1}
                />
              ) : (
                skill
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function SkillsMap(): React.JSX.Element {
  const [selection, setSelection] = useState<number | null>(null);
  const selected: number = selection ?? 0;
  const animate: boolean = selection !== null;
  const group: SkillGroup = skillGroups[selected];
  const animal = skillTrailAnimals[selected];

  return (
    <>
      <div className="skills-explorer">
        <div className="skills-map">
          <svg
            className="skills-map-trail"
            viewBox="0 0 400 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <g id="skills-map-grove">
                <path
                  d="M12 0 5 12h3L2 22h8v5h4v-5h8l-6-10h3Z"
                  fill="#466a51"
                />
                <path d="m27 9-5 9h2l-5 8h6v4h3v-4h7l-5-8h2Z" fill="#789071" />
              </g>
              <path id="skills-map-grass" d="m0 7 3 4m3-8 1 8m5-6-2 6" />
            </defs>
            <path
              className="skills-map-pond"
              d="M181 118c14-8 32-6 44 2 11 8 13 20 2 25-11 5-18-2-29 1-13 3-32-3-31-13 0-5 6-10 14-15Z"
            />
            <path
              className="skills-map-contours"
              d="M-20 142C62 164 93 86 178 98S291 166 432 120M-20 162C62 184 112 106 174 117S289 188 432 141M-20 252C89 203 143 278 222 260S336 203 432 242M-20 273C89 224 143 299 222 281S336 224 432 263"
            />
            <path
              className="skills-map-route"
              d="M30 8Q58 67 100 60T210 71Q270 84 300 60C377 78 374 151 300 180Q252 201 213 169T100 180C30 203 39 273 100 300Q145 323 207 292T300 300Q347 322 375 353"
              vectorEffect="non-scaling-stroke"
            />
            <g className="skills-map-groves">
              <use href="#skills-map-grove" x="11" y="12" />
              <use href="#skills-map-grove" x="177" y="13" />
              <use href="#skills-map-grove" x="358" y="78" />
              <use href="#skills-map-grove" x="15" y="119" />
              <use href="#skills-map-grove" x="221" y="214" />
              <use href="#skills-map-grove" x="354" y="237" />
              <use href="#skills-map-grove" x="24" y="316" />
              <use href="#skills-map-grove" x="161" y="323" />
            </g>
            <g className="skills-map-grass">
              <use href="#skills-map-grass" x="142" y="96" />
              <use href="#skills-map-grass" x="243" y="126" />
              <use href="#skills-map-grass" x="162" y="205" />
              <use href="#skills-map-grass" x="67" y="227" />
              <use href="#skills-map-grass" x="310" y="223" />
              <use href="#skills-map-grass" x="241" y="320" />
            </g>
            <path
              className="skills-map-stones"
              d="m163 153 4-5 8-1 5 4-2 4h-12Zm14 5 5-3 5 2-1 3h-7ZM346 264l4-5 7 1 2 4-3 3h-8Z"
            />
          </svg>
          <ol
            className="skills-map-stops"
            aria-label="Plekken op de boskaart"
            role="list"
          >
            {skillGroups.map((stop, index) => {
              const { name, label, track } = skillTrailAnimals[index];

              return (
                <li key={stop.title}>
                  <button
                    className="skills-map-stop"
                    type="button"
                    aria-label={`${label} — ${stop.title}`}
                    aria-controls="skills-map-details"
                    aria-pressed={selected === index}
                    onClick={(): void => {
                      if (index !== selected) setSelection(index);
                    }}
                  >
                    <span className="skills-map-animal">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={track} />
                      </svg>
                      <img
                        src={`../bosdieren/${name}.svg`}
                        alt=""
                        width="76"
                        height="52"
                      />
                    </span>
                    <span className="skills-map-sign">{stop.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div
          className="skills-map-panel"
          id="skills-map-details"
          aria-live="polite"
          aria-atomic="true"
        >
          <div
            className="skills-map-detail"
            data-writing={animate || undefined}
            key={animal.name}
          >
            <div className="skills-map-panel-heading">
              <div>
                <span className="eyebrow">{animal.label}</span>
                <h3>
                  {animate ? (
                    <WrittenText text={group.title} delay={25} />
                  ) : (
                    group.title
                  )}
                </h3>
              </div>
              <SkillNoteAnimal name={animal.name} animate={animate} />
            </div>
            <SkillList group={group} animate={animate} />
          </div>
        </div>
      </div>
    </>
  );
}

export function About(): React.JSX.Element {
  const projectsHref = pageHref('over', 'projecten');

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div className="section-heading">
            <h1>Ik ben Milan</h1>
            <div className="prose">
              <p>
                Ik studeer Toegepaste Informatica aan Thomas More en werk graag
                aan en met computers. Ik schrijf graag code, maar vind het
                minstens zo leuk om uit te zoeken hoe een computer in elkaar zit
                of waarom iets niet werkt zoals ik verwacht.
              </p>
              <p>
                Ik wil graag begrijpen hoe dingen werken. Als ik iets nog niet
                snap, krijg ik net zin om het uit te zoeken. Daarom past IT zo
                goed bij mij: het is zo’n breed vakgebied dat ik altijd een
                nieuwe uitdaging kan vinden en kan blijven bijleren.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section skills">
        <LandscapeHill className="about-hill" />
        <div className="container">
          <h2 className="about-section-title">Waar ik mee werk</h2>
          <SkillsMap />
          <a className="text-link about-project-link" href={projectsHref}>
            Bekijk wat ik ermee maak <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
      <section className="section interests">
        <LandscapeHill className="about-hill" />
        <div className="container">
          <h2 className="about-section-title">Wat ik graag doe</h2>
          <div className="interest-journal">
            <article>
              <h3>
                <AboutIcon path="m3 24 9-15 5 8 4-6 8 13M9 14l3 2 3-2m-5 15c0-3 10-2 10-5 0-2-4-2-4-4" />
                Wandelen
              </h3>
              <p>
                Ik ga graag wandelen en op avontuur. Ik vind het leuk om een
                route te proberen die ik nog niet ken en te zien waar ik uitkom.
              </p>
            </article>
            <article>
              <h3>
                <AboutIcon path="M5 27c-4-8 7-24 22-22 2 15-14 26-22 22Zm0 0L27 5M10 19l3 3m1-7 3 3m1-7 3 3" />
                Rugby
              </h3>
              <p>
                Wat ik leuk vind aan rugby, is dat je op elkaar moet kunnen
                rekenen. Iedereen heeft een rol en je merkt op het veld meteen
                wat je samen kunt bereiken.
              </p>
            </article>
            <article>
              <h3>
                <AboutIcon path="M16 3c3 3 7 4 11 4v8c0 6-4 11-11 14C9 26 5 21 5 15V7c4 0 8-1 11-4Zm0 7 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" />
                Guild Wars 2
              </h3>
              <p>
                In Guild Wars 2 verken ik graag nieuwe plekken in Tyria. Ik vind
                het vooral leuk om samen met anderen op pad te gaan en onderweg
                uitdagingen aan te pakken.
              </p>
            </article>
            <article className="journal-kookaburra">
              <div>
                <h3>Mijn kookaburra</h3>
                <p>
                  De kookaburra op deze pagina verwijst naar mijn totemnaam:
                  ‘Competitieve Kookaburra’.
                </p>
              </div>
              <Bird />
            </article>
          </div>
        </div>
      </section>
      <section className="section about-closing">
        <LandscapeHill className="about-hill" />
        <div className="container">
          <h2>Verder kijken?</h2>
          <p>
            Neem gerust een kijkje bij mijn projecten. Heb je een vraag of wil
            je iets met me bespreken? Stuur me gerust een bericht.
          </p>
          <div className="about-links">
            <a className="text-link" href={projectsHref}>
              Bekijk mijn projecten <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href={pageHref('over', 'contact')}>
              Neem contact op <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
