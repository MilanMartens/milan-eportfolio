import { expect, test } from 'vitest';
import { contactEmail, cvFile, projects } from '../data/content';
import { renderStaticPage } from '../entries/prerender';

test('genereert kerninhoud en directe links voor alle routes', (): void => {
  const home: HTMLElement = parse(renderStaticPage('home'));
  const about: HTMLElement = parse(renderStaticPage('over'));
  const projectPage: HTMLElement = parse(renderStaticPage('projecten'));
  const contact: HTMLElement = parse(renderStaticPage('contact'));

  expect(home.querySelector('main h1')).toHaveTextContent(
    'Ik ben Milan Martens',
  );
  expect(home.querySelector('main')).toHaveTextContent('Mijn webapps');
  expect(about.querySelector('main')).toHaveTextContent('Programmeertalen');
  expect(projectPage.querySelector('main h1')).toHaveTextContent(
    'Mijn projecten',
  );
  const entries: NodeListOf<HTMLElement> =
    projectPage.querySelectorAll('.project-entry');
  expect(entries).toHaveLength(projects.length);
  projects.forEach((project, index): void => {
    expect(entries[index]).toHaveTextContent(project.description);
    if (project.contribution) {
      expect(entries[index]).toHaveTextContent(project.contribution);
    }
  });
  expect(contact.querySelector('main h1')).toHaveTextContent(
    'Even kennismaken?',
  );
  expect(
    contact.querySelector(`a[href="mailto:${contactEmail}"]`),
  ).not.toBeNull();
  expect(contact.querySelector(`a[href="../${cvFile}"]`)).not.toBeNull();
});

function parse(html: string): HTMLElement {
  const root: HTMLElement = document.createElement('div');
  root.innerHTML = html;
  return root;
}
