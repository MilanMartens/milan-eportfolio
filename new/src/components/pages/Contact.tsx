import {
  contactEmail,
  cvFile,
  githubUrl,
  linkedinUrl,
} from '../../data/content';

export function Contact(): React.JSX.Element {
  return (
    <section className="contact-page">
      <div className="container">
        <div className="contact-grid">
          <div>
            <h1>Even kennismaken?</h1>
            <p>
              Heb je een vraag, wil je iets over mijn werk bespreken of wil je
              gewoon kennismaken? Stuur me gerust een bericht.
            </p>
          </div>
          <div className="contact-waypoint">
            <div
              className="contact-board"
              role="group"
              aria-label="Contactlinks en cv"
            >
              <a
                className="contact-card contact-card-wide"
                href={`mailto:${contactEmail}`}
              >
                <strong>E-mail</strong>
                <span className="contact-card-email">{contactEmail}</span>
                <span className="contact-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="contact-card contact-card-wide"
                href={`../${cvFile}`}
              >
                <strong>Bekijk mijn cv</strong>
                <span>PDF</span>
                <span className="contact-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="contact-card"
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <strong>LinkedIn</strong>
                <span>Stuur me een bericht</span>
                <span className="contact-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="contact-card"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <strong>GitHub</strong>
                <span>Bekijk mijn werk</span>
                <span className="contact-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
            <img
              src="../bosdieren/konijn.svg"
              alt=""
              width="120"
              height="124"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
