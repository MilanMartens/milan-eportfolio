import type { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { PageDocument } from '../components/templates/PageDocument';
import type { Page } from '../lib/navigation';
import '../styles.css';

export function renderPage(page: Page, content: ReactNode): void {
  const root: HTMLElement | null = document.getElementById('root');
  if (!root) throw new Error('Root-element ontbreekt');
  const view: React.JSX.Element = (
    <PageDocument page={page}>{content}</PageDocument>
  );
  if (root.hasChildNodes()) {
    hydrateRoot(root, view);
  } else {
    createRoot(root).render(view);
  }
}
