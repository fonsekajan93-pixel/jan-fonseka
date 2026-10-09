import { copyFile, lstat, mkdir, readdir, realpath, rm } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Only explicitly approved public files are copied; never copy the repository.
const projectRoot = await realpath(dirname(fileURLToPath(import.meta.url)));
const outputDirectory = resolve(projectRoot, 'dist');
const publicFiles = [
  'index.html',
  'styles.css',
  'script.js',
  'site.config.js',
  'impressum.html',
  'datenschutz.html',
  'assets/favicon.svg',
  'assets/inter-latin.woff2',
  'assets/jan-fonseka.webp',
];

const normalizePath = (value) => process.platform === 'win32' ? value.toLowerCase() : value;
const samePath = (left, right) => normalizePath(left) === normalizePath(right);
const isInsideProject = (path) => {
  const localPath = relative(projectRoot, path);
  return localPath !== '' && !localPath.startsWith('..') && !isAbsolute(localPath);
};

// Limit cleanup to this build's exact output directory, including on Windows.
if (!samePath(outputDirectory, join(projectRoot, 'dist')) || !isInsideProject(outputDirectory)) {
  throw new Error('Unsafe build output: expected the dist directory inside this project.');
}

const { siteConfig } = await import(pathToFileURL(join(projectRoot, 'site.config.js')).href);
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

let outputExists = false;
try {
  await lstat(outputDirectory);
  outputExists = true;
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
if (outputExists) {
  await inspectOutputDirectory(outputDirectory);
  await rm(outputDirectory, { recursive: true });
}
await mkdir(outputDirectory);

for (const publicFile of publicFiles) {
  const destination = join(outputDirectory, publicFile);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(join(projectRoot, publicFile), destination);
}

console.log(`Prepared ${publicFiles.length} public files in ${outputDirectory}.`);
console.log(resumeUrl ? 'Approved resume PDF included.' : 'No resume PDF configured; the email request remains available.');
console.log('Local build only. No files have been uploaded or published.');
