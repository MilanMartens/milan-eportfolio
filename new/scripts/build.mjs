import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await mkdir('.vite', { recursive: true });
const serverDir = await mkdtemp(resolve('.vite/prerender-'));

try {
  await build({
    publicDir: false,
    build: {
      ssr: 'src/entries/prerender.tsx',
      outDir: serverDir,
      rollupOptions: {
        input: 'src/entries/prerender.tsx',
      },
    },
  });
  const { renderStaticPage } = await import(
    pathToFileURL(resolve(serverDir, 'prerender.js')).href
  );
  const routes = {
    home: 'index.html',
    over: 'over/index.html',
    projecten: 'projecten/index.html',
    contact: 'contact/index.html',
  };
  const markup = Object.entries(routes).map(([page, file]) => [
    file,
    renderStaticPage(page),
  ]);
  await build();
  for (const [file, content] of markup) {
    const path = resolve('dist', file);
    const html = await readFile(path, 'utf8');
    const root = '<div id="root"></div>';
    if (!html.includes(root))
      throw new Error(`Root-element ontbreekt: ${file}`);
    await writeFile(
      path,
      html.replace(root, () => `<div id="root">${content}</div>`),
    );
  }
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
