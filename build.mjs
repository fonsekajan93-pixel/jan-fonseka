import { copyFile, lstat, mkdir, readFile, readdir, realpath, rm } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Only explicitly approved public files are copied; never copy the repository.
const projectRoot = await realpath(dirname(fileURLToPath(import.meta.url)));
const previewOnly = process.argv.includes('--preview');
if (process.argv.slice(2).some((argument) => argument !== '--preview')) throw new Error('Usage: node build.mjs [--preview]');
const outputDirectory = resolve(projectRoot, previewOnly ? '.preview/site' : 'dist');
const publicFiles = [
  'index.html',
  'styles.css',
  'script.js',
  'site.config.js',
  'impressum.html',
  'datenschutz.html',
  '404.html',
  '.htaccess',
  'assets/favicon.svg',
  'assets/inter-latin.woff2',
  'assets/jan-fonseka.webp',
  'assets/cisco-netzwerkplan.png',
];

const normalizePath = (value) => process.platform === 'win32' ? value.toLowerCase() : value;
const samePath = (left, right) => normalizePath(left) === normalizePath(right);
const isInsideProject = (path) => {
  const localPath = relative(projectRoot, path);
  return localPath !== '' && !localPath.startsWith('..') && !isAbsolute(localPath);
};

// Limit cleanup to this build's exact output directory, including on Windows.
if (![join(projectRoot, 'dist'), join(projectRoot, '.preview', 'site')].some((path) => samePath(outputDirectory, path)) || !isInsideProject(outputDirectory)) {
  throw new Error('Unsafe build output directory.');
}

const { siteConfig } = await import(pathToFileURL(join(projectRoot, 'site.config.js')).href);
const { releaseChecks } = await import(pathToFileURL(join(projectRoot, 'release.config.mjs')).href);
if (!previewOnly) {
  const requiredChecks = ['legalDetailsConfirmed', 'hostingAndEmailPrivacyConfirmed', 'httpsAndRedirectVerified', 'stratoHeadersAndAccessVerified', 'ownerApprovedPublication'];
  const blockers = requiredChecks.filter((name) => releaseChecks[name] !== true);
  if (siteConfig.emailVerified !== true) blockers.push('emailVerified: delivery and reply-as-alias test');
  const homeHtml = await readFile(join(projectRoot, 'index.html'), 'utf8');
  if (/data-contact-status|Der E-Mail-Kontakt wird vorbereitet/.test(homeHtml)) blockers.push('index.html: static contact fallback still describes a pending mailbox');
  for (const legalPage of ['impressum.html', 'datenschutz.html']) {
    const html = await readFile(join(projectRoot, legalPage), 'utf8');
    if (html.includes('data-legal-blocker')) blockers.push(`${legalPage}: unresolved legal draft`);
    if (!html.includes(`href="mailto:${siteConfig.email}"`)) blockers.push(`${legalPage}: static verified email missing`);
  }
  if (blockers.length) throw new Error(`Release blocked:\n- ${blockers.join('\n- ')}\nUse node build.mjs --preview for LOCAL review only.`);
}
const resumeUrl = siteConfig.resumeUrl;
if (typeof resumeUrl !== 'string') {
  throw new Error('siteConfig.resumeUrl must be an empty string or the approved local PDF path.');
}
if (resumeUrl !== '') {
  if (resumeUrl !== 'assets/lebenslauf-jan-fonseka.pdf') {
    throw new Error('Only assets/lebenslauf-jan-fonseka.pdf is approved for the public resume.');
  }
  publicFiles.push(resumeUrl);
}

// Check sources before deleting an old build. Reject links/junctions at any level.
for (const publicFile of publicFiles) {
  let sourcePath = projectRoot;
  const parts = publicFile.split('/');
  for (const [index, part] of parts.entries()) {
    sourcePath = join(sourcePath, part);
    const stats = await lstat(sourcePath);
    if (stats.isSymbolicLink() || !samePath(await realpath(sourcePath), sourcePath)) {
      throw new Error(`Linked public asset is not allowed: ${publicFile}`);
    }
    if (index === parts.length - 1 ? !stats.isFile() : !stats.isDirectory()) {
      throw new Error(`Expected a regular public file: ${publicFile}`);
    }
  }
  if (!isInsideProject(sourcePath)) {
    throw new Error(`Public asset escapes the project: ${publicFile}`);
  }
}

async function inspectOutputDirectory(directory) {
  const stats = await lstat(directory);
  if (!stats.isDirectory() || stats.isSymbolicLink() || !samePath(await realpath(directory), directory)) {
    throw new Error(`Refusing to clean a linked or unexpected build directory: ${directory}`);
  }
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = join(directory, entry.name);
    if (entry.isSymbolicLink()) {
      throw new Error(`Refusing to clean a build containing a link or junction: ${entryPath}`);
    }
    if (entry.isDirectory()) await inspectOutputDirectory(entryPath);
  }
}

// Check every existing output parent, not only the final directory.
let outputParent = projectRoot;
for (const part of relative(projectRoot, outputDirectory).split(/[\\/]/)) {
  outputParent = join(outputParent, part);
  try {
    const stats = await lstat(outputParent);
    if (!stats.isDirectory() || stats.isSymbolicLink() || !samePath(await realpath(outputParent), outputParent)) {
      throw new Error(`Unsafe output parent: ${outputParent}`);
    }
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
}
async function clearGeneratedDirectory(directory) {
  if (![join(projectRoot, 'dist'), join(projectRoot, '.preview', 'site')].some((path) => samePath(directory, path))) {
    throw new Error('Refusing to clear an unexpected directory.');
  }
  try {
    await inspectOutputDirectory(directory);
    if (samePath(directory, join(projectRoot, '.preview', 'site'))) {
      // A running Windows preview can hold individual files open. Keep the verified
      // directory and overwrite the explicit allowlist below. preview.mjs has the
      // same allowlist, so stale files can never be requested through the server.
      return;
    } else {
      await rm(directory, { recursive: true });
    }
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
}
await clearGeneratedDirectory(outputDirectory);
await mkdir(outputDirectory, { recursive: true });

for (const publicFile of publicFiles) {
  const destination = join(outputDirectory, publicFile);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(join(projectRoot, publicFile), destination);
}

console.log(`Prepared ${publicFiles.length} public files in ${outputDirectory}.`);
if (previewOnly) {
  // An old upload bundle may still contain superseded contacts. Do not leave it available.
  await clearGeneratedDirectory(join(projectRoot, 'dist'));
  console.log('Local review only. Refreshed allowlisted preview files and removed any stale dist bundle.');
}
console.log(resumeUrl ? 'Approved resume PDF included.' : 'No resume PDF configured. No download is advertised.');
console.log(siteConfig.emailVerified ? 'Contact enabled after owner verification.' : 'Email contact is pending verification and not enabled.');
console.log('Local build only. No files have been uploaded or published.');
