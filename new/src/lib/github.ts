import { githubUsername } from '../data/content';

export interface Repository {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  pushed_at?: string | null;
  created_at: string;
  html_url: string;
}
function isRepository(value: unknown): value is Repository {
  if (typeof value !== 'object' || value === null) return false;
  const item: Record<string, unknown> = value as Record<string, unknown>;
  return (
    typeof item.id === 'number' &&
    typeof item.name === 'string' &&
    (typeof item.description === 'string' || item.description === null) &&
    (typeof item.language === 'string' || item.language === null) &&
    typeof item.stargazers_count === 'number' &&
    typeof item.created_at === 'string' &&
    typeof item.updated_at === 'string' &&
    (item.pushed_at == null || typeof item.pushed_at === 'string') &&
    typeof item.html_url === 'string'
  );
}
export async function getRepositories(
  signal: AbortSignal,
): Promise<Repository[]> {
  const repositories: Repository[] = [];
  let page: number = 1;
  while (true) {
    const response: Response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?per_page=100&page=${page}`,
      { signal },
    );
    if (!response.ok) throw new Error('GitHub is niet beschikbaar');
    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(isRepository))
      throw new Error('Ongeldige GitHub-gegevens');
    repositories.push(...data);
    if (data.length < 100) return repositories;
    page += 1;
  }
}

export interface ContributedRepository extends Repository {
  full_name: string;
  contributed_at: string;
}

interface Contribution {
  id: number;
  fullName: string;
  date: string;
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === 'object'
    ? (value as Record<string, unknown>)
    : undefined;
}

function readContribution(event: unknown): Contribution | undefined {
  const item: Record<string, unknown> | undefined = asRecord(event);
  const repo: Record<string, unknown> | undefined = asRecord(item?.repo);
  const actor: Record<string, unknown> | undefined = asRecord(item?.actor);
  const username: string = githubUsername.toLowerCase();
  const isContribution: boolean =
    item?.type === 'PushEvent' ||
    (item?.type === 'PullRequestEvent' &&
      asRecord(item.payload)?.action === 'opened');

  if (
    !isContribution ||
    typeof actor?.login !== 'string' ||
    actor.login.toLowerCase() !== username ||
    typeof repo?.id !== 'number' ||
    typeof repo.name !== 'string' ||
    !/^[\w.-]+\/[\w.-]+$/.test(repo.name) ||
    repo.name.toLowerCase().startsWith(`${username}/`) ||
    typeof item?.created_at !== 'string'
  ) {
    return undefined;
  }

  return { id: repo.id, fullName: repo.name, date: item.created_at };
}

export async function getContributedRepositories(
  signal: AbortSignal,
  excluded: ReadonlySet<string>,
  limit: number,
): Promise<{ repositories: ContributedRepository[]; incomplete: boolean }> {
  const contributions: Map<number, Contribution> = new Map();
  let incomplete: boolean = false;

  // The public event feed returns at most 300 events from the last 30 days.
  for (let page: number = 1; page <= 3; page += 1) {
    try {
      const response: Response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(githubUsername)}/events/public?per_page=100&page=${page}`,
        { signal },
      );
      if (!response.ok)
        throw new Error('GitHub-activiteit is niet beschikbaar');
      const events: unknown = await response.json();
      if (!Array.isArray(events))
        throw new Error('Ongeldige GitHub-activiteit');

      for (const event of events) {
        const contribution: Contribution | undefined = readContribution(event);
        if (
          !contribution ||
          excluded.has(contribution.fullName.toLowerCase())
        ) {
          continue;
        }
        const previous: Contribution | undefined = contributions.get(
          contribution.id,
        );
        if (!previous || contribution.date > previous.date) {
          contributions.set(contribution.id, contribution);
        }
      }

      // Events arrive newest first; only the newest candidates need details.
      if (events.length < 100 || contributions.size >= limit) break;
    } catch (error: unknown) {
      if (signal.aborted || page === 1) throw error;
      incomplete = true;
      break;
    }
  }

  const latest: Contribution[] = [...contributions.values()]
    .sort((a: Contribution, b: Contribution): number =>
      b.date.localeCompare(a.date),
    )
    .slice(0, limit);
  const results: PromiseSettledResult<ContributedRepository>[] =
    await Promise.allSettled(
      latest.map(
        async (contribution: Contribution): Promise<ContributedRepository> => {
          const path: string = contribution.fullName
            .split('/')
            .map(encodeURIComponent)
            .join('/');
          const response: Response = await fetch(
            `https://api.github.com/repos/${path}`,
            { signal },
          );
          if (!response.ok) throw new Error('Repository niet beschikbaar');
          const data: unknown = await response.json();
          const fullName: unknown = asRecord(data)?.full_name;
          if (
            !isRepository(data) ||
            data.id !== contribution.id ||
            typeof fullName !== 'string'
          ) {
            throw new Error('Ongeldige repositorygegevens');
          }
          return {
            ...data,
            full_name: fullName,
            contributed_at: contribution.date,
          };
        },
      ),
    );
  const repositories: ContributedRepository[] = [];
  for (const result of results) {
    if (result.status === 'fulfilled') repositories.push(result.value);
    else incomplete = true;
  }
  return { repositories, incomplete };
}
