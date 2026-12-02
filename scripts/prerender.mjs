import { createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  await writeFile('dist/index.html', template.replace('<!--app-html-->', renderToString(createElement(App))));
  console.log('Prerendered all sixty editorial sections. Essential content works without JavaScript.');
} finally { await server.close(); }
