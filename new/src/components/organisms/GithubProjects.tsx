import { useEffect, useState } from 'react';
import {
  githubUrl,
  githubUsername,
  projects,
  type Project,
} from '../../data/content';
import {
  getContributedRepositories,
  getRepositories,
  type ContributedRepository,
  type Repository,
} from '../../lib/github';

type ListedRepository = Repository | ContributedRepository;

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | {
      status: 'success';
      owned: Repository[];
      contributed: ContributedRepository[];
      ownedUnavailable: boolean;
      contributionsIncomplete: boolean;
    };

const recentLimit: number = 3;
const owner: string = githubUsername.toLowerCase();
const excluded: ReadonlySet<string> = new Set(
  projects.flatMap((project: Project): string[] => {
    const name: string | undefined = project.githubRepository?.toLowerCase();
    return name ? [name.includes('/') ? name : `${owner}/${name}`] : [];
  }),
);

function activityDate(repo: ListedRepository): string {
  return 'contributed_at' in repo
    ? repo.contributed_at
    : (repo.pushed_at ?? repo.updated_at);
}

function RepositoryList({
  repositories,
}: {
  repositories: ListedRepository[];
}): React.JSX.Element {
  return (
    <div className="repo-list">
      {repositories.map((repo: ListedRepository): React.JSX.Element => {
        const name: string = 'full_name' in repo ? repo.full_name : repo.name;
        return (
          <article className="repo" key={repo.id}>
            <h4>{name}</h4>
            {repo.language && <p className="repo-language">{repo.language}</p>}
            {repo.description && <p>{repo.description}</p>}
            <a
              className="text-link"
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Bekijk ${name} op GitHub`}
            >
              Bekijk op GitHub <span aria-hidden="true">↗</span>
            </a>
          </article>
        );
      })}
    </div>
  );
}
export function GithubProjects(): React.JSX.Element {
  const [state, setState] = useState<State>({ status: 'loading' });
  useEffect((): (() => void) => {
    const controller: AbortController = new AbortController();
    void Promise.allSettled([
      getRepositories(controller.signal),
      getContributedRepositories(controller.signal, excluded, recentLimit),
    ]).then(([owned, contributed]): void => {
      if (controller.signal.aborted) return;
      if (owned.status === 'rejected' && contributed.status === 'rejected') {
        setState({ status: 'error' });
        return;
      }
      setState({
        status: 'success',
        owned: owned.status === 'fulfilled' ? owned.value : [],
        contributed:
          contributed.status === 'fulfilled'
            ? contributed.value.repositories
            : [],
        ownedUnavailable: owned.status === 'rejected',
        contributionsIncomplete:
          contributed.status === 'rejected' || contributed.value.incomplete,
      });
    });
    return (): void => controller.abort();
  }, []);
  const available: Repository[] =
    state.status === 'success'
      ? state.owned.filter(
          (repo: Repository): boolean =>
            !excluded.has(`${owner}/${repo.name.toLowerCase()}`),
        )
      : [];
  const recent: Map<number, ListedRepository> = new Map(
    available.map((repo: Repository) => [repo.id, repo]),
  );
  if (state.status === 'success') {
    for (const repo of state.contributed) {
      if (!excluded.has(repo.full_name.toLowerCase()) && !recent.has(repo.id)) {
        recent.set(repo.id, repo);
      }
    }
  }
  const newest: ListedRepository[] = [...recent.values()]
    .sort(
      (a: ListedRepository, b: ListedRepository): number =>
        activityDate(b).localeCompare(activityDate(a)) ||
        b.created_at.localeCompare(a.created_at),
    )
    .slice(0, recentLimit);
  const newestIds: Set<number> = new Set(
    newest.map((repo: Repository): number => repo.id),
  );
  const starred: Repository[] = available
    .filter(
      (repo: Repository): boolean =>
        !newestIds.has(repo.id) && repo.stargazers_count > 0,
    )
    .sort(
      (a: Repository, b: Repository): number =>
        b.stargazers_count - a.stargazers_count ||
        b.created_at.localeCompare(a.created_at),
    )
    .slice(0, 3);
  return (
    <section className="github-section" aria-labelledby="github-titel">
      <div className="container">
        <div className="repo-board">
          <div className="repo-board-heading">
            <h2 id="github-titel">Meer op GitHub</h2>
            <img
              src="../kookaburra.svg"
              width="662"
              height="787"
              loading="lazy"
              decoding="async"
              alt=""
            />
          </div>
          {state.status === 'loading' && (
            <p className="repo-status" role="status">
              Repositories laden…
            </p>
          )}
          {state.status === 'error' && (
            <p className="repo-status" role="alert">
              De repositories konden niet worden opgehaald. Probeer het later
              opnieuw.
            </p>
          )}
          {state.status === 'success' && state.ownedUnavailable && (
            <p className="repo-status" role="status">
              Mijn eigen repositories konden niet worden opgehaald.
            </p>
          )}
          {state.status === 'success' && state.contributionsIncomplete && (
            <p className="repo-status" role="status">
              Bijdragen aan andere repositories konden niet volledig worden
              opgehaald.
            </p>
          )}
          {state.status === 'success' &&
            newest.length === 0 &&
            !state.ownedUnavailable &&
            !state.contributionsIncomplete && (
              <p className="repo-status">
                Momenteel zijn er geen recente openbare repositories om te
                tonen.
              </p>
            )}
          {newest.length > 0 && (
            <div className="repo-group">
              <h3>Nieuwste repositories</h3>
              <RepositoryList repositories={newest} />
            </div>
          )}
          {starred.length > 0 && (
            <div className="repo-group">
              <h3>Overige repositories met de meeste sterren</h3>
              <RepositoryList repositories={starred} />
            </div>
          )}
          <a
            className="text-link repo-board-link"
            href={`${githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            Bekijk alle repositories op GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
