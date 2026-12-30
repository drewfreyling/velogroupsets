import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, mkdirSync, writeFileSync, renameSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';
import { join } from 'node:path';

const scopes = [
  'data/manufacturers',
  'data/groupsets',
  'data/components',
  'data/schemas/component-type.schema.json',
  'apps/web/src/pages',
  'apps/api/openapi.json',
];
const kindFor = (path) => /^data\/(manufacturers|groupsets|components)\/[^/]+\.json$/.exec(path)?.[1];
export const latestDate = (...dates) => dates.filter(Boolean).sort().at(-1);
// Index pages also change when a complete manufacturer/range is removed.
export const catalogueChangeDate = (history) =>
  latestDate(...[...history.files].filter(([path]) => path.startsWith('data/')).map(([, date]) => date));

// Runs only while generating static assets. Git, not the build clock, owns dates.
export function readCatalogueHistory({
  root = process.cwd(),
  allowDirty = !process.env.CI,
  now = () => new Date(),
  cacheDirectory,
} = {}) {
  const git = (args) =>
    execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
  if (git(['rev-parse', '--is-shallow-repository']).trim() !== 'false') {
    throw new Error(
      'Catalogue dates require full Git history. Use checkout fetch-depth: 0 or git fetch --unshallow.',
    );
  }
  const dirty = [];
  const status = git(['status', '--porcelain=v1', '-z', '--untracked-files=all', '--', ...scopes]).split(
    '\0',
  );
  for (let i = 0; i < status.length; i++) {
    const entry = status[i];
    if (!entry) continue;
    const code = entry.slice(0, 2),
      path = entry.slice(3);
    if (/[RC]/.test(code)) {
      const previous = status[++i];
      if (code.includes('R')) dirty.push({ change: 'D', path: previous });
      dirty.push({ change: 'A', path });
    } else dirty.push({ change: code.includes('D') ? 'D' : 'M', path });
  }
  if (!allowDirty && dirty.length)
    throw new Error(
      'Commit catalogue and page changes before building in CI; last_modified must come from Git.',
    );
  const today = dirty.length ? now().toISOString().slice(0, 10) : undefined;
  let cachePath, cacheKey;
  if (cacheDirectory) {
    cachePath = join(cacheDirectory, 'catalogue-history.json');
    const hash = createHash('sha256')
      .update(git(['rev-parse', 'HEAD']))
      .update(JSON.stringify(status))
      .update(today || '');
    const implementation = join(root, 'apps/web/src/lib/git-history.mjs');
    if (existsSync(implementation)) hash.update(readFileSync(implementation));
    for (const { path } of dirty) {
      hash.update(path);
      if (existsSync(join(root, path))) hash.update(readFileSync(join(root, path)));
    }
    cacheKey = hash.digest('hex');
    try {
      const cached = JSON.parse(readFileSync(cachePath, 'utf8'));
      if (cached.version === 1 && cached.key === cacheKey) {
        const keys = ['manufacturers', 'groupsets', 'components', 'files'];
        if (keys.every((key) => Array.isArray(cached.maps[key]))) {
          return Object.fromEntries(keys.map((key) => [key, new Map(cached.maps[key])]));
        }
      }
    } catch {
      /* Missing or invalid cache: regenerate from Git. */
    }
  }
  const result = { manufacturers: new Map(), groupsets: new Map(), components: new Map(), files: new Map() };
  const events = [];
  let commit, date;
  const log = git([
    'log',
    '--first-parent',
    '--format=@@%H %cI',
    '--name-status',
    '--no-renames',
    '--full-history',
    '--diff-merges=first-parent',
    '--',
    ...scopes,
  ]);
  for (const line of log.split('\n')) {
    if (line.startsWith('@@')) {
      const split = line.indexOf(' ');
      commit = line.slice(2, split);
      date = new Date(line.slice(split + 1)).toISOString().slice(0, 10);
    } else if (/^[AMDT]\t/.test(line)) {
      const [change, path] = line.split('\t');
      if (!result.files.has(path)) result.files.set(path, date);
      if (kindFor(path)) events.push({ change, path, commit, date });
    }
  }

  // Read historical JSON in one batch, including old memberships and deletions.
  // This keeps the former parent current when a shared part moves or disappears.
  const refs = new Set();
  for (const event of events) {
    if (event.change !== 'D') refs.add(`${event.commit}:${event.path}`);
    if (event.change !== 'A') refs.add(`${event.commit}^:${event.path}`);
  }
  for (const event of dirty) if (kindFor(event.path)) refs.add(`HEAD:${event.path}`);
  const queries = [...refs],
    blobs = new Map();
  if (queries.length) {
    const buffer = execFileSync('git', ['cat-file', '--batch'], {
      cwd: root,
      input: queries.join('\n') + '\n',
      maxBuffer: 128 * 1024 * 1024,
    });
    let offset = 0;
    for (const ref of queries) {
      const end = buffer.indexOf(10, offset);
      if (end < 0) throw new Error('Incomplete Git object response while reading catalogue history.');
      const header = buffer.subarray(offset, end).toString('utf8');
      offset = end + 1;
      if (header.endsWith(' missing')) continue;
      const match = /^[a-f0-9]+ blob (\d+)$/.exec(header);
      if (!match) throw new Error(`Expected a catalogue blob: ${ref}`);
      const size = Number(match[1]);
      const text = buffer.subarray(offset, offset + size).toString('utf8');
      offset += size + 1;
      // Historical malformed records cannot supply parent membership evidence.
      // Their file dates remain available; current JSON is validated separately.
      try {
        blobs.set(ref, JSON.parse(text));
      } catch {
        /* historical invalid JSON */
      }
    }
  }
  const bump = (map, id, changed) => {
    if (typeof id === 'string') map.set(id, latestDate(map.get(id), changed));
  };
  function apply(kind, record, changed, working = false) {
    if (!record || typeof record.id !== 'string') return;
    if (kind === 'components') {
      // History is newest first; use the actual latest commit for this record.
      if (working || !result.components.has(record.id)) result.components.set(record.id, changed);
      for (const id of record.groupset_ids || []) bump(result.groupsets, id, changed);
      bump(result.manufacturers, record.manufacturer_id, changed);
    } else if (kind === 'groupsets') {
      bump(result.groupsets, record.id, changed);
      bump(result.manufacturers, record.manufacturer_id, changed);
    } else bump(result.manufacturers, record.id, changed);
  }
  for (const event of events) {
    const kind = kindFor(event.path);
    if (event.change !== 'D') apply(kind, blobs.get(`${event.commit}:${event.path}`), event.date);
    if (event.change !== 'A') apply(kind, blobs.get(`${event.commit}^:${event.path}`), event.date);
  }
  if (dirty.length) {
    for (const event of dirty) {
      result.files.set(event.path, today);
      const kind = kindFor(event.path);
      if (!kind) continue;
      apply(kind, blobs.get(`HEAD:${event.path}`), today, true);
      if (event.change !== 'D' && existsSync(join(root, event.path))) {
        apply(kind, JSON.parse(readFileSync(join(root, event.path), 'utf8')), today, true);
      }
    }
  }
  if (cachePath) {
    mkdirSync(cacheDirectory, { recursive: true });
    const temporary = `${cachePath}.${process.pid}.${randomUUID()}.tmp`;
    writeFileSync(
      temporary,
      JSON.stringify({
        version: 1,
        key: cacheKey,
        maps: Object.fromEntries(Object.entries(result).map(([key, map]) => [key, [...map]])),
      }),
    );
    renameSync(temporary, cachePath);
  }
  return result;
}
