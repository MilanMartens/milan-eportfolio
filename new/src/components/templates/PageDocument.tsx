import { StrictMode, type ReactNode } from 'react';
import type { Page } from '../../lib/navigation';
import { Layout } from './Layout';

interface PageDocumentProps {
  page: Page;
  children: ReactNode;
}

export function PageDocument({
  page,
  children,
}: PageDocumentProps): React.JSX.Element {
  return (
    <StrictMode>
      <Layout page={page}>{children}</Layout>
    </StrictMode>
  );
}
