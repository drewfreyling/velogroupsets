import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, renameSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { readCatalogueHistory, catalogueChangeDate } from '../apps/web/src/lib/git-history.mjs';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'catalogue-dates-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (args, env = {}) =>
    execFileSync('git', args, { cwd: root, encoding: 'utf8', env: { ...process.env, ...env } });
  const put = (path, data) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), typeof data === 'string' ? data : JSON.stringify(data));
  };
  const commit = (date, message = 'data: fixture', extra = {}) => {
    git(['add', '.']);
    git(
      [
        '-c',
        'user.name=Catalogue test',
        '-c',
        'user.email=catalogue@example.invalid',
        'commit',
        '-qm',
        message,
      ],
      {
        GIT_AUTHOR_DATE: date,
        GIT_COMMITTER_DATE: date,
        ...extra,
      },
    );
  };
  git(['init', '-q', '-b', 'main']);
  put('.gitignore', 'node_modules/\n');
  put('data/manufacturers/maker.json', { id: 'maker' });
  for (const id of ['group-a', 'group-b']) put(`data/groupsets/${id}.json`, { id, manufacturer_id: 'maker' });
  const part = (groups = ['group-a']) => ({ id: 'part', manufacturer_id: 'maker', groupset_ids: groups });
  put('data/components/part.json', part());
  put('data/schemas/component-type.schema.json', {});
  commit('2020-01-01T12:00:00Z');
  const read = (options) => readCatalogueHistory({ root, allowDirty: false, ...options });
  return { root, git, put, commit, part, read };
}

test('dates come from the affecting committer history, never author or rebuild dates', (t) => {
  const f = fixture(t);
  f.put('data/components/part.json', { ...f.part(), weight_g: 200 });
  f.commit('2020-01-03T01:00:00+02:00', 'data: update weight', { GIT_AUTHOR_DATE: '2030-01-01T00:00:00Z' });
  f.put('README.md', 'Unrelated change');
  f.commit('2020-01-10T12:00:00Z', 'docs: unrelated');
  const dates = f.read({ now: () => new Date('2040-01-01') });
  assert.equal(dates.components.get('part'), '2020-01-02');
  assert.equal(dates.groupsets.get('group-a'), '2020-01-02');
  assert.equal(dates.groupsets.get('group-b'), '2020-01-01');
  assert.equal(dates.manufacturers.get('maker'), '2020-01-02');
});

test('shared parts, membership removals and deletions update the affected parents', (t) => {
  const f = fixture(t);
  f.put('data/components/part.json', f.part(['group-a', 'group-b']));
  f.commit('2020-01-02T12:00:00Z');
  f.put('data/components/part.json', f.part(['group-b']));
  f.commit('2020-01-03T12:00:00Z');
  let dates = f.read();
  assert.equal(dates.groupsets.get('group-a'), '2020-01-03');
  assert.equal(dates.groupsets.get('group-b'), '2020-01-03');
  rmSync(join(f.root, 'data/components/part.json'));
  f.commit('2020-01-04T12:00:00Z');
  dates = f.read();
  assert.equal(dates.groupsets.get('group-a'), '2020-01-03');
  assert.equal(dates.groupsets.get('group-b'), '2020-01-04');
  assert.equal(dates.manufacturers.get('maker'), '2020-01-04');
});

test('catalogue indexes retain the removal date when an entire manufacturer disappears', (t) => {
  const f = fixture(t);
  rmSync(join(f.root, 'data/components/part.json'));
  rmSync(join(f.root, 'data/groupsets'), { recursive: true });
  rmSync(join(f.root, 'data/manufacturers/maker.json'));
  f.commit('2020-01-06T12:00:00Z');
  assert.equal(catalogueChangeDate(f.read()), '2020-01-06');
});

test('renames retain stable record identities and their integration date', (t) => {
  const f = fixture(t);
  renameSync(join(f.root, 'data/components/part.json'), join(f.root, 'data/components/renamed.json'));
  f.commit('2020-01-05T12:00:00Z');
  const dates = f.read();
  assert.equal(dates.components.get('part'), '2020-01-05');
  assert.equal(dates.groupsets.get('group-a'), '2020-01-05');
});

test('first-parent merge changes receive the main-branch integration date', (t) => {
  const f = fixture(t);
  f.git(['checkout', '-qb', 'catalogue-change']);
  f.put('data/components/part.json', { ...f.part(), weight_g: 200 });
  f.commit('2020-01-02T12:00:00Z');
  f.git(['checkout', '-q', 'main']);
  f.put('README.md', 'Separate main change');
  f.commit('2020-01-03T12:00:00Z');
  f.git(
    [
      '-c',
      'user.name=Catalogue test',
      '-c',
      'user.email=catalogue@example.invalid',
      'merge',
      '--no-ff',
      '-qm',
      'Merge catalogue-change',
      'catalogue-change',
    ],
    {
      GIT_AUTHOR_DATE: '2020-01-04T12:00:00Z',
      GIT_COMMITTER_DATE: '2020-01-04T12:00:00Z',
    },
  );
  assert.equal(f.read().components.get('part'), '2020-01-04');
});

test('merging discarded branch changes does not date unchanged published content', (t) => {
  const f = fixture(t);
  f.git(['checkout', '-qb', 'discarded-change']);
  f.put('data/components/part.json', { ...f.part(), weight_g: 200 });
  f.commit('2020-01-02T12:00:00Z');
  f.git(['checkout', '-q', 'main']);
  f.git(
    [
      '-c',
      'user.name=Catalogue test',
      '-c',
      'user.email=catalogue@example.invalid',
      'merge',
      '--no-ff',
      '-s',
      'ours',
      '-qm',
      'Merge discarded-change',
      'discarded-change',
    ],
    {
      GIT_AUTHOR_DATE: '2020-01-03T12:00:00Z',
      GIT_COMMITTER_DATE: '2020-01-03T12:00:00Z',
    },
  );
  const dates = f.read();
  assert.equal(dates.components.get('part'), '2020-01-01');
  assert.equal(dates.groupsets.get('group-a'), '2020-01-01');
  assert.equal(dates.manufacturers.get('maker'), '2020-01-01');
});

test('local previews and cached dates follow dirty content, while CI rejects dirty inputs', (t) => {
  const f = fixture(t),
    cacheDirectory = join(f.root, 'node_modules/.cache/history');
  const options = { cacheDirectory, now: () => new Date('2020-02-01T12:00:00Z') };
  assert.equal(f.read(options).components.get('part'), '2020-01-01');
  f.put('data/components/part.json', f.part(['group-b']));
  assert.throws(() => f.read(options), /Commit catalogue and page changes/);
  assert.equal(f.read({ ...options, allowDirty: true }).groupsets.get('group-b'), '2020-02-01');
  // Same porcelain status, different memberships: a status-only cache is stale.
  f.put('data/components/part.json', { ...f.part(), weight_g: 200 });
  const changed = f.read({ ...options, allowDirty: true });
  assert.equal(changed.groupsets.get('group-b'), '2020-01-01');
  assert.equal(changed.components.get('part'), '2020-02-01');
  f.commit('2020-02-02T12:00:00Z');
  assert.equal(
    f.read({ ...options, now: () => new Date('2050-01-01') }).components.get('part'),
    '2020-02-02',
  );
});

test('shallow checkouts fail instead of dating every record to the latest commit', (t) => {
  const f = fixture(t),
    destination = join(f.root, 'shallow');
  f.put('README.md', 'Second commit');
  f.commit('2020-01-02T12:00:00Z');
  f.git(['clone', '-q', '--depth=1', pathToFileURL(f.root).href, destination]);
  assert.throws(() => readCatalogueHistory({ root: destination }), /full Git history/);
});
