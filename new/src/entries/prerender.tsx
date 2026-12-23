import { renderToString } from 'react-dom/server';
import { Home } from '../components/pages/Home';
import { About } from '../components/pages/About';
import { ProjectsPage } from '../components/pages/ProjectsPage';
import { Contact } from '../components/pages/Contact';
import { PageDocument } from '../components/templates/PageDocument';
import type { Page } from '../lib/navigation';

const pages: Record<Page, React.JSX.Element> = {
  home: <Home />,
  over: <About />,
  projecten: <ProjectsPage />,
  contact: <Contact />,
};

export function renderStaticPage(page: Page): string {
  return renderToString(<PageDocument page={page}>{pages[page]}</PageDocument>);
}
