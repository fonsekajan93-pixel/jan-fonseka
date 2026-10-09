import { cp, mkdir } from 'node:fs/promises';

// Only website files belong in the deployment, never Git metadata or project notes.
const files = ['index.html', 'impressum.html', 'datenschutz.html', 'styles.css', 'script.js', 'assets'];
await mkdir(new URL('./dist/', import.meta.url), { recursive: true });
for (const file of files) {
  await cp(new URL(file, import.meta.url), new URL(`dist/${file}`, import.meta.url), { recursive: true });
}
console.log('Static website prepared in dist/.');
