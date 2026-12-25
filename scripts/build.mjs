import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHome, renderArticle, renderAbout } from '../src/render.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

async function readJson(p) {
  return JSON.parse(await fs.readFile(p, 'utf8'));
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  for (const ent of await fs.readdir(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name);
    const d = path.join(dest, ent.name);
    if (ent.isDirectory()) await copyDir(s, d);
    else await fs.copyFile(s, d);
  }
}

const registry = await readJson(path.join(root, 'themes/registry.json'));
const index = await readJson(path.join(root, 'content/index.json'));
const articles = await readJson(path.join(root, 'content/articles.json'));
const live = index.live_sites;

await fs.rm(dist, { recursive: true, force: true });
await fs.mkdir(dist, { recursive: true });
try {
  await copyDir(path.join(root, 'content/images/web'), path.join(dist, 'images/web'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

for (const id of live) {
  const theme = registry.themes.find((t) => t.id === id);
  if (!theme) throw new Error(`missing theme ${id}`);
  const siteHost = `ai${id}.altaimobile.com`;
  const siteDir = path.join(dist, `ai${id}`);
  await fs.mkdir(path.join(siteDir, 'posts'), { recursive: true });
  await fs.writeFile(path.join(siteDir, 'index.html'), renderHome({ theme, articles, siteHost }));
  await fs.writeFile(path.join(siteDir, 'about.html'), renderAbout({ theme, siteHost, articles }));
  for (const article of articles) {
    await fs.writeFile(
      path.join(siteDir, 'posts', `${article.slug}.html`),
      renderArticle({ theme, article, siteHost }),
    );
  }
  await fs.writeFile(path.join(siteDir, 'theme.json'), JSON.stringify(theme, null, 2));
  if (id >= 1 && id <= 50) {
    await fs.copyFile(path.join(root, 'ads.txt'), path.join(siteDir, 'ads.txt'));
  }
  console.log('built', siteHost);
}

await fs.writeFile(
  path.join(dist, 'manifest.json'),
  JSON.stringify({ builtAt: new Date().toISOString(), live, articleCount: articles.length }, null, 2),
);
console.log('done ->', dist);
