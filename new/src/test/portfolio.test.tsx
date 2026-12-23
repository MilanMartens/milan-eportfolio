import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import kookaburraUrl from '../assets/kookaburra_animatie.svg?url';
import { Layout } from '../components/templates/Layout';
import { ProjectDetailsDialog } from '../components/organisms/ProjectDetailsDialog';
import { About } from '../components/pages/About';
import { Home } from '../components/pages/Home';
import { ProjectsPage } from '../components/pages/ProjectsPage';
import type { Project } from '../data/content';

const repositories: object[] = [
  {
    id: 1,
    name: 'oud-populair',
    description: 'Beschrijving',
    language: 'TypeScript',
    stargazers_count: 9,
    created_at: '2020-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    html_url: 'https://github.com/MilanMartens/oud-populair',
  },
  {
    id: 2,
    name: 'nieuw',
    description: null,
    language: null,
    stargazers_count: 0,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-02-01T00:00:00Z',
    html_url: 'https://github.com/MilanMartens/nieuw',
  },
  {
    id: 3,
    name: 'Datascience-Project',
    description: null,
    language: null,
    stargazers_count: 50,
    created_at: '2025-01-01T00:00:00Z',
    updated_at: '2025-02-01T00:00:00Z',
    html_url: 'https://github.com/MilanMartens/Datascience-Project',
  },
  {
    id: 4,
    name: 'recenter',
    description: null,
    language: 'JavaScript',
    stargazers_count: 12,
    created_at: '2024-06-01T00:00:00Z',
    updated_at: '2024-06-01T00:00:00Z',
    html_url: 'https://github.com/MilanMartens/recenter',
  },
  {
    id: 5,
    name: 'recentste',
    description: null,
    language: null,
    stargazers_count: 0,
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
    html_url: 'https://github.com/MilanMartens/recentste',
  },
  {
    id: 6,
    name: 'oud-zonder-sterren',
    description: null,
    language: null,
    stargazers_count: 0,
    created_at: '2019-01-01T00:00:00Z',
    updated_at: '2019-01-01T00:00:00Z',
    html_url: 'https://github.com/MilanMartens/oud-zonder-sterren',
  },
];
test('toont afzonderlijke paginalinks en het wandelpad', async (): Promise<void> => {
  const user: ReturnType<typeof userEvent.setup> = userEvent.setup();
  render(
    <Layout page="home">
      <Home />
    </Layout>,
  );
  expect(screen.getByRole('link', { name: 'Projecten' })).toHaveAttribute(
    'href',
    './projecten/',
  );
  expect(
    screen.getByRole('img', { name: /wandelpad door een dennenbos/i }),
  ).toBeInTheDocument();
  await user.tab();
  expect(screen.getByRole('link', { name: 'Ga naar inhoud' })).toHaveFocus();
  expect(
    screen.getByRole('link', { name: 'Home', current: 'page' }),
  ).toBeInTheDocument();
});
test('wisselt het sitethema met het toetsenbord en bewaart de voorkeur', async (): Promise<void> => {
  const user: ReturnType<typeof userEvent.setup> = userEvent.setup();
  const root: HTMLElement = document.documentElement;
  root.dataset.theme = 'day';
  try {
    const { unmount } = render(
      <Layout page="home">
        <Home />
      </Layout>,
    );
    const button: HTMLElement = within(
      screen.getByRole('navigation', { name: 'Hoofdnavigatie' }),
    ).getByRole('button', { name: 'Donkere modus' });
    expect(
      screen.getAllByRole('button', { name: 'Donkere modus' }),
    ).toHaveLength(1);
    button.focus();
    await user.keyboard('[Space]');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(root).toHaveAttribute('data-theme', 'night');
    expect(window.localStorage.getItem('portfolio-trail-light')).toBe('night');

    unmount();
    render(
      <Layout page="contact">
        <p>Contact</p>
      </Layout>,
    );
    expect(
      screen.getByRole('button', { name: 'Donkere modus' }),
    ).toHaveAttribute('aria-pressed', 'true');
  } finally {
    delete root.dataset.theme;
    window.localStorage.removeItem('portfolio-trail-light');
  }
});
test('opent het projectoverzicht alleen via de projectselectieknop', async (): Promise<void> => {
  const user: ReturnType<typeof userEvent.setup> = userEvent.setup();
  const { container } = render(
    <Layout page="home">
      <Home />
    </Layout>,
  );

  const dialog: HTMLDialogElement | null = container.querySelector('dialog');
  if (!dialog) throw new Error('Projectoverzicht ontbreekt');
  // jsdom does not implement the native dialog methods.
  dialog.showModal = (): void => dialog.setAttribute('open', '');
  dialog.close = (): void => dialog.removeAttribute('open');

  const fox: HTMLElement = screen.getByRole('button', {
    name: 'Ga naar de vos',
  });
  await user.click(fox);
  expect(screen.queryByRole('dialog', { name: /een eerste blik/i })).toBeNull();

  const trigger: HTMLElement = screen.getByRole('button', {
    name: 'Bekijk twee projecten',
  });
  await user.click(trigger);

  expect(
    screen.getByRole('dialog', { name: /een eerste blik/i }),
  ).toBeVisible();
  expect(
    screen.getByRole('heading', { name: /een eerste blik/i }),
  ).toHaveFocus();
  await user.click(screen.getByRole('button', { name: /feest op tafel/i }));
  expect(screen.getByRole('dialog', { name: 'Feest op Tafel' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Sluiten' }));
  expect(
    screen.getByRole('dialog', { name: /een eerste blik/i }),
  ).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Sluiten' }));
  expect(trigger).toHaveFocus();
});

test('toont decoratieve vogels uitsluitend in de bosillustratie', (): void => {
  const { container } = render(
    <Layout page="home">
      <Home />
    </Layout>,
  );
  expect(
    container.querySelectorAll('.forest-birds .forest-flight'),
  ).toHaveLength(3);
  expect(container.querySelector('.forest-birds image')).toHaveAttribute(
    'href',
    kookaburraUrl,
  );
  const sharedBirds = container.querySelectorAll('[data-perch-artwork]');
  expect(sharedBirds).toHaveLength(2);
  sharedBirds.forEach((artwork) => {
    const index = artwork.getAttribute('data-perch-artwork');
    const reference = `#${artwork.id}`;
    expect(
      container.querySelector(`[data-perch-source="${index}"] use`),
    ).toHaveAttribute('href', reference);
    expect(
      container.querySelector(`[data-perch-bird="${index}"] use`),
    ).toHaveAttribute('href', reference);
  });
  expect(container.querySelector('.forest-birds')).toHaveAttribute(
    'aria-hidden',
    'true',
  );
  expect(
    screen.queryByRole('button', { name: /vogelanimatie/i }),
  ).not.toBeInTheDocument();
});

test('schrijft alleen de gekozen vaardighedencategorie met direct toegankelijke tekst', async (): Promise<void> => {
  vi.stubGlobal(
    'fetch',
    vi.fn(
      async (): Promise<Response> =>
        new Response(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke="#171620"><path d="M1 1L4 2"/></g></svg>',
        ),
    ),
  );
  const user: ReturnType<typeof userEvent.setup> = userEvent.setup();
  render(<About />);
  const initialHeading: HTMLElement = screen.getByRole('heading', {
    name: 'Programmeertalen',
  });
  const panel: HTMLElement | null = initialHeading.closest('[aria-live]');
  if (!panel) throw new Error('Vaardighedenpaneel ontbreekt');
  expect(panel.querySelector('[data-writing]')).toBeNull();

  await user.click(
    screen.getByRole('button', { name: 'Egel — Frameworks en web' }),
  );
  expect(
    within(panel).getByRole('heading', { name: 'Frameworks en web' }),
  ).toBeVisible();
  expect(within(panel).getAllByRole('listitem')).toHaveLength(9);
  expect(panel.querySelectorAll('.skills-ink-letter').length).toBeGreaterThan(
    9,
  );
  const firstSketch: Element | null = panel.querySelector(
    '.skills-note-animal[data-sketch="ready"] svg',
  );
  expect(firstSketch?.querySelector('path')).toHaveAttribute('pathLength', '1');

  await user.click(screen.getByRole('button', { name: 'Vos — Tools' }));
  expect(within(panel).getByRole('heading', { name: 'Tools' })).toBeVisible();
  expect(
    within(panel).queryByRole('heading', { name: 'Frameworks en web' }),
  ).toBeNull();
  expect(within(panel).getAllByRole('listitem')).toHaveLength(4);
  expect(firstSketch).not.toBeInTheDocument();
  expect(panel.querySelector('.skills-note-animal img')).toHaveAttribute(
    'src',
    '../bosdieren/vos.svg',
  );
});

test('toont één previewplaceholder en herstelt de toetsenbordfocus', async (): Promise<void> => {
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValue({ ok: true, json: async (): Promise<object[]> => [] }),
  );
  const user: ReturnType<typeof userEvent.setup> = userEvent.setup();
  render(<ProjectsPage />);
  const trigger: HTMLElement = screen.getByRole('button', {
    name: 'Bekijk dossier: RugbyPulse',
  });
  await user.click(trigger);
  const dialog: HTMLElement = screen.getByRole('dialog', {
    name: 'RugbyPulse',
  });
  const close: HTMLElement = within(dialog).getByRole('button', {
    name: 'Sluiten',
  });
  const link: HTMLElement = within(dialog).getByRole('link', {
    name: 'Bekijk de website',
  });

  fireEvent.error(within(dialog).getByRole('img'));
  expect(within(dialog).queryByRole('img')).not.toBeInTheDocument();
  expect(
    within(dialog).getByText('Nog geen projectbeeld beschikbaar.'),
  ).toBeVisible();
  expect(
    within(dialog).queryByRole('button', { name: 'Volgende foto' }),
  ).not.toBeInTheDocument();
  expect(close).toHaveFocus();
  await user.tab({ shift: true });
  expect(link).toHaveFocus();
  await user.tab();
  expect(close).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(dialog).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});

test('toont galerijbediening alleen bij meerdere beschikbare afbeeldingen', async (): Promise<void> => {
  const project: Project = {
    name: 'Testproject',
    description: 'Projectbeschrijving',
    technologies: ['TypeScript'],
    coverImage: 'cover.png',
    galleryImages: [undefined, 'cover.png', 'detail.png'],
  };
  const user: ReturnType<typeof userEvent.setup> = userEvent.setup();
  const { rerender } = render(
    <ProjectDetailsDialog
      project={project}
      page="projecten"
      onClose={vi.fn()}
    />,
  );
  const dialog: HTMLElement = screen.getByRole('dialog');
  const next: HTMLElement = within(dialog).getByRole('button', {
    name: 'Volgende foto',
  });
  expect(
    within(dialog).getAllByRole('button', { name: /toon afbeelding/i }),
  ).toHaveLength(2);
  await user.click(next);
  expect(within(dialog).getByRole('img')).toHaveAttribute(
    'src',
    '../detail.png',
  );
  const secondThumb: HTMLElement = within(dialog).getByRole('button', {
    name: 'Toon afbeelding 2',
  });
  expect(secondThumb).toHaveAttribute('aria-current', 'true');
  await user.keyboard('{ArrowLeft}');
  expect(within(dialog).getByText('Afbeelding 1 van 2')).toBeVisible();
  await user.click(secondThumb);
  expect(within(dialog).getByText('Afbeelding 2 van 2')).toBeVisible();
  expect(secondThumb).toHaveAttribute('aria-current', 'true');

  rerender(
    <ProjectDetailsDialog
      project={{ ...project, galleryImages: [undefined] }}
      page="projecten"
      onClose={vi.fn()}
    />,
  );
  expect(within(dialog).getByRole('img')).toHaveAttribute(
    'src',
    '../cover.png',
  );
  expect(next).not.toBeInTheDocument();
  expect(
    within(dialog).queryByRole('button', { name: /toon afbeelding/i }),
  ).not.toBeInTheDocument();
});
test('toont projecten en aanvullende GitHub-repositories zonder dubbels', async (): Promise<void> => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: async (): Promise<object[]> => repositories,
    }),
  );
  render(
    <Layout page="projecten">
      <ProjectsPage />
    </Layout>,
  );
  expect(
    screen.getByRole('heading', { name: 'Feest op Tafel' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Over mij' })).toHaveAttribute(
    'href',
    '../over/',
  );
  const heading: HTMLElement = await screen.findByRole('heading', {
    name: 'Nieuwste repositories',
  });
  const group: HTMLElement = heading.closest('.repo-group') as HTMLElement;
  expect(
    within(group).getByRole('heading', { name: 'nieuw' }),
  ).toBeInTheDocument();
  const starredHeading: HTMLElement = screen.getByRole('heading', {
    name: 'Overige repositories met de meeste sterren',
  });
  const starredGroup: HTMLElement = starredHeading.closest(
    '.repo-group',
  ) as HTMLElement;
  expect(
    within(starredGroup).getByRole('link', {
      name: 'Bekijk oud-populair op GitHub',
    }),
  ).toHaveAttribute('href', 'https://github.com/MilanMartens/oud-populair');
  expect(screen.getAllByRole('heading', { name: 'recenter' })).toHaveLength(1);
  expect(
    screen.queryByRole('heading', { name: 'oud-zonder-sterren' }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: 'Bekijk alle repositories op GitHub' }),
  ).toHaveAttribute('href', 'https://github.com/MilanMartens?tab=repositories');
  expect(
    screen.queryByRole('heading', { name: 'Datascience-Project' }),
  ).not.toBeInTheDocument();
});
test('mengt eigen repositories met bevestigde openbare bijdragen op activiteitsdatum', async (): Promise<void> => {
  const projectUrl: string = 'https://github.com/team/Datascience-Project';
  const eventRepo: { id: number; name: string } = {
    id: 20,
    name: 'team/Datascience-Project',
  };
  const pendingActivity: object[] = [
    { type: 'WatchEvent', repo: { id: 22, name: 'team/alleen-een-ster' } },
    { type: 'PushEvent', repo: eventRepo, created_at: '2026-02-01T00:00:00Z' },
    { type: 'PushEvent', repo: eventRepo, created_at: '2026-01-30T00:00:00Z' },
    {
      type: 'PullRequestEvent',
      payload: { action: 'opened' },
      repo: { id: 21, name: 'organisatie/site' },
      created_at: '2026-01-20T00:00:00Z',
    },
  ].map((event) => ({
    actor: { login: 'MilanMartens' },
    created_at: '2026-02-02T00:00:00Z',
    ...event,
  }));
  const fetchMock = vi.fn(async (url: string): Promise<Response> => {
    if (url.includes('/events/public')) return Response.json(pendingActivity);
    if (url.endsWith('/repos/team/Datascience-Project')) {
      return Response.json({
        ...repositories[0],
        id: 20,
        name: 'Datascience-Project',
        full_name: 'team/Datascience-Project',
        html_url: projectUrl,
      });
    }
    if (url.endsWith('/repos/organisatie/site')) {
      return Response.json({
        ...repositories[0],
        id: 21,
        name: 'site',
        full_name: 'organisatie/site',
        html_url: 'https://github.com/organisatie/site',
      });
    }
    return Response.json(
      repositories.map((repo) =>
        repo === repositories[1]
          ? { ...repo, pushed_at: '2026-01-25T00:00:00Z' }
          : repo,
      ),
    );
  });
  vi.stubGlobal('fetch', fetchMock);
  render(<ProjectsPage />);

  const heading: HTMLElement = await screen.findByRole('heading', {
    name: 'Nieuwste repositories',
  });
  const group: HTMLElement = heading.closest('.repo-group') as HTMLElement;
  expect(
    within(group)
      .getAllByRole('heading', { level: 4 })
      .map((node) => node.textContent),
  ).toEqual(['team/Datascience-Project', 'nieuw', 'organisatie/site']);
  expect(
    within(group).getByRole('link', {
      name: 'Bekijk team/Datascience-Project op GitHub',
    }),
  ).toHaveAttribute('href', projectUrl);
  expect(
    fetchMock.mock.calls.filter(([url]) =>
      url.endsWith('/repos/team/Datascience-Project'),
    ),
  ).toHaveLength(1);
  expect(
    fetchMock.mock.calls.some(([url]) => url.includes('alleen-een-ster')),
  ).toBe(false);
});

test('behoudt eigen repositories wanneer GitHub-activiteit niet beschikbaar is', async (): Promise<void> => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string): Promise<Response> =>
      url.includes('/events/public')
        ? new Response(null, { status: 403 })
        : Response.json(repositories),
    ),
  );
  render(<ProjectsPage />);
  expect(
    await screen.findByRole('heading', { name: 'nieuw' }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/bijdragen aan andere repositories konden niet volledig/i),
  ).toBeInTheDocument();
});

test('toont een foutmelding als GitHub niet bereikbaar is', async (): Promise<void> => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('netwerk')));
  render(<ProjectsPage />);
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'De repositories konden niet worden opgehaald',
  );
  expect(
    screen.queryByText(/geen recente openbare repositories/i),
  ).not.toBeInTheDocument();
});
test('toont een melding bij een lege lijst', async (): Promise<void> => {
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValue({ ok: true, json: async (): Promise<object[]> => [] }),
  );
  render(<ProjectsPage />);
  expect(
    await screen.findByText(
      'Momenteel zijn er geen recente openbare repositories om te tonen.',
    ),
  ).toBeInTheDocument();
});
