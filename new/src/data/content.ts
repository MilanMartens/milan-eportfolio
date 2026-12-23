export const githubUsername: string = 'MilanMartens';
export const githubUrl: string = `https://github.com/${githubUsername}`;
export const linkedinUrl: string =
  'https://www.linkedin.com/in/milan1-martens/';
export const contactEmail: string = 'r1034512@student.thomasmore.be';
export const cvFile: string = 'cv-milan-martens.pdf';

export interface Project {
  name: string;
  description: string;
  details?: string[];
  contribution?: string;
  technologies: string[];
  coverImage?: string | undefined;
  galleryImages?: Array<string | undefined>;
  url?: string;
  linkLabel?: string;
  githubRepository?: string;
}

// Voeg extra projecten met zelf aangeleverde gegevens toe aan deze lijst.
export const projects: Project[] = [
  {
    name: 'Feest op Tafel',
    description:
      'Een webapp voor eventorganisatie met gastenlijsten en taakverdeling.',
    details: [
      'Gasten beheren met rollen en taakverdeling.',
      'Betalingen via Stripe en duidelijke flows voor deelnemers.',
      'E-mail editor voor communicatie richting gasten.',
    ],
    contribution:
      'Ik werkte aan Stripe-betalingen, een mail editor en CRUD-pagina’s.',
    technologies: ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'SQL'],
    coverImage: 'Feest_op_tafel/landing_page.png',
    galleryImages: [
      'Feest_op_tafel/besteling.png',
      'Feest_op_tafel/mail_editor.png',
      'Feest_op_tafel/overschotjes.png',
      'Feest_op_tafel/overschoten_beheren.png',
    ],
    url: 'https://krea.feestoptafel.be/',
    linkLabel: 'Bekijk de website',
  },
  {
    name: 'RugbyPulse',
    description:
      'Een webapp voor rugbywerking met trainingen, wedstrijden en spelersoverzichten.',
    details: [
      'Dashboards met data uit verschillende bronnen.',
      'Back-endlogica voor planning en overzichten.',
      'Focus op leesbaarheid en snelle workflows voor clubs.',
    ],
    contribution:
      'Ik ontwikkelde back-endfunctionaliteit en koppelde databronnen aan dashboards.',
    technologies: ['Laravel', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'SQL'],
    coverImage: 'projectbeelden/rugbypulse.png',
    url: 'https://rugbypulse.rugbypulse.be/',
    linkLabel: 'Bekijk de website',
  },
  {
    name: 'KVV Rauw — Spelersmanagementsysteem',
    description:
      'Analyse en ontwerp voor de digitalisatie van een voetbalclub, met use cases, prototypes en een UML-datamodel.',
    details: [
      'Use cases en prioriteiten voor kernflows.',
      'Prototypes om schermen en navigatie te valideren.',
      'UML-datamodel als basis voor implementatie.',
    ],
    contribution:
      'Ik werkte aan use cases, kernentiteiten en functionele prioriteiten.',
    technologies: ['UML', 'Figma', 'Data modeling'],
    coverImage: 'KVV_Rouw/use_case_diagram.png',
  },
  {
    name: 'Hack The Future Hackathon',
    description: 'Een proof-of-concept voor serverless eventverwerking op AWS.',
    details: [
      'Serverless eventflow als proof-of-concept.',
      'Integratietests om de keten end-to-end te valideren.',
      'Technische demo en presentatie van keuzes.',
    ],
    contribution:
      'In groep werkte ik aan de eventflow, integratietests en technische presentatie.',
    technologies: ['AWS', 'Cloud', 'Serverless'],
    coverImage: 'Hack_The_Future/Presentation.png',
    url: 'https://www.linkedin.com/posts/milan1-martens_thomasmore-itfactory-hackthefuture-activity-7394441115581444096-cOIH',
    linkLabel: 'Bekijk het verslag op LinkedIn',
  },
  {
    name: 'Gaz-Planché',
    description: 'Een responsive online visitekaartje voor een coverband.',
    details: [
      'Compacte one-pager met duidelijke structuur.',
      'Responsive lay-out voor mobiel en desktop.',
      'Oplevering met eenvoudig beheer van content.',
    ],
    contribution: 'Ik verzorgde de front-end, contentstructuur en oplevering.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    coverImage: 'projectbeelden/gaz-planche.png',
    url: 'https://gazplanche.netlify.app/',
    linkLabel: 'Bekijk de website',
  },
  {
    name: 'Giro d’Italia — Data Analyse',
    description:
      'Analyse en visualisatie van historische wielerdata, verzameld via webscraping.',
    details: [
      'Webscraping om historische datasets op te bouwen.',
      'Data cleaning en verrijking voor analyses.',
      'Visualisaties om trends en uitschieters te tonen.',
    ],
    contribution: 'Ik werkte aan scraping, data cleaning en visualisaties.',
    technologies: [
      'Python',
      'Beautiful Soup',
      'Pandas',
      'Matplotlib',
      'Jupyter',
    ],
    coverImage: 'projectbeelden/giro-etappewinnaars.png',
    galleryImages: [
      'projectbeelden/giro-etappeafstand.png',
      'projectbeelden/giro-landen.png',
    ],
    url: 'https://github.com/MilanMartens/Datascience-Project',
    linkLabel: 'Bekijk de code',
    githubRepository: 'Datascience-Project',
  },
  {
    name: 'Terra Primordia',
    description:
      'Een full-stackwebsite met gebruikersflows en persistente data.',
    details: [
      'Full-stack basis met persistente data.',
      'Gebruikersflows van registratie tot gebruik.',
      'Afwerking van UI voor een consistente ervaring.',
    ],
    contribution:
      'Ik werkte aan de technische basis, functionaliteiten en afwerking van de interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'SQL'],
    coverImage: 'projectbeelden/terra-primordia.png',
    url: 'https://terra-primordia.netlify.app/',
    linkLabel: 'Bekijk de website',
  },
];

export interface SkillGroup {
  title: string;
  skills: string[];
}
export const skillGroups: SkillGroup[] = [
  {
    title: 'Programmeertalen',
    skills: ['JavaScript', 'Python', 'C#', 'Java'],
  },
  {
    title: 'Frameworks en web',
    skills: [
      'HTML & CSS',
      'Tailwind CSS',
      'React',
      'Laravel & Livewire',
      'FastAPI',
      'Spring Boot',
      'Spring JPA',
      '.NET',
      'Alpine.js',
    ],
  },
  {
    title: 'Databanken',
    skills: ['SQL', 'MySQL', 'SQLite', 'NoSQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    skills: ['Git & GitHub', 'Docker', 'Figma', 'Adobe Photoshop'],
  },
  {
    title: 'Data en analyse',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Beautiful Soup', 'Qlik'],
  },
  {
    title: 'Ontwerp en samenwerking',
    skills: [
      'UML & System Design',
      'Objectgeoriënteerd programmeren',
      'Teamwerk',
      'Zelfstandig problemen oplossen',
    ],
  },
];
