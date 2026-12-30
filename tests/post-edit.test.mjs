import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { changedTargets, checkChanged, validateTofu } from '../scripts/check-changed.mjs';

const repository = fileURLToPath(new URL('../', import.meta.url));
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'post-edit-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) =>
    execFileSync('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd: root, encoding: 'utf8' });
  const put = (path, content) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  };
  const commit = () => {
    git('add', '.');
    git(
      '-c',
      'user.name=Hook test',
      '-c',
      'user.email=test@example.invalid',
      '-c',
      'commit.gpgsign=false',
      'commit',
      '-qm',
      'chore: fixture',
    );
  };
  git('init', '-q', '-b', 'main');
  put('.gitignore', 'node_modules/\n.cache/\n');
  put('package.json', '{"type":"module"}');
  put('tracked.mjs', 'export const baseline = 1;\n');
  copyFileSync(join(repository, 'eslint.config.mjs'), join(root, 'eslint.config.mjs'));
  for (const name of ['.prettierrc.json', '.prettierignore']) {
    copyFileSync(join(repository, name), join(root, name));
  }
  symlinkSync(join(repository, 'node_modules'), join(root, 'node_modules'), 'dir');
  commit();
  return { root, git, put, commit };
}

test('post-edit checks include staged, unstaged and new code with literal filenames, and ignore removed code', async (t) => {
  const f = fixture(t);
  f.put('tracked.mjs', 'export const changed = 2;\n');
  f.put('staged.mjs', 'export const staged = true;\n');
  f.git('add', 'staged.mjs');
  f.put('controls [pair].mjs', 'export const pair = true;\n');
  assert.deepEqual(changedTargets(f.root).files.sort(), ['controls [pair].mjs', 'staged.mjs', 'tracked.mjs']);
  assert.equal((await checkChanged({ root: f.root })).exitCode, 0);
  rmSync(join(f.root, 'tracked.mjs'));
  assert.equal(changedTargets(f.root).files.includes('tracked.mjs'), false);
});

test('catalogue and docs edits skip lint and OpenTofu, while generated JS stays ignored', async (t) => {
  const f = fixture(t);
  f.put('data/components/test.json', '{}');
  f.put('README.md', '# Fixture\n');
  let calls = 0;
  assert.equal(
    (
      await checkChanged({
        root: f.root,
        run: () => {
          calls++;
        },
      })
    ).exitCode,
    0,
  );
  assert.equal(calls, 0);
  f.put('apps/api/generated/fixture.mjs', 'this is invalid javascript');
  assert.equal((await checkChanged({ root: f.root })).exitCode, 0);
});

test('format-only JSON and Markdown edits use the project settings without linting data or changing the index', async (t) => {
  const f = fixture(t);
  const data = '{"model":"fixture","weight_g":123}';
  f.put('data/components/controls [pair].json', data);
  f.git('add', 'data/components/controls [pair].json');
  f.put('README.md', '# Fixture\n\n-   catalogue\n');
  f.put('wrangler.jsonc', '{"name":"fixture"}');
  f.put('apps/api/generated/ignored.json', 'invalid generated JSON');
  f.put('apps/api/openapi.json', 'invalid generated OpenAPI');
  assert.deepEqual(changedTargets(f.root).files, []);
  assert.equal(changedTargets(f.root).all, false);
  assert.equal(changedTargets(f.root).tofu, false);
  const result = await checkChanged({
    root: f.root,
    format: true,
    hook: true,
    run: () => assert.fail('JSON and Markdown must not invoke OpenTofu'),
  });
  assert.equal(result.exitCode, 0, result.output);
  const read = (file) => readFileSync(join(f.root, file), 'utf8');
  assert.equal(read('data/components/controls [pair].json'), '{ "model": "fixture", "weight_g": 123 }\n');
  assert.equal(read('README.md'), '# Fixture\n\n- catalogue\n');
  assert.equal(read('wrangler.jsonc'), '{ "name": "fixture" }\n');
  assert.doesNotThrow(() => JSON.parse(read('wrangler.jsonc')));
  assert.equal(read('apps/api/generated/ignored.json'), 'invalid generated JSON');
  assert.equal(read('apps/api/openapi.json'), 'invalid generated OpenAPI');
  assert.equal(f.git('show', ':data/components/controls [pair].json'), data);
  f.put('data/components/controls [pair].json', '{"model":');
  const invalid = await checkChanged({ root: f.root, format: true, hook: true });
  assert.equal(invalid.exitCode, 2);
  assert.match(invalid.output, /Prettier failed/);
});

test('Astro and TypeScript linting accepts valid files and feeds actual Astro errors back to the AI', async (t) => {
  const f = fixture(t);
  f.put('control.ts', 'export function describe(teeth: number) { return String(teeth); }\n');
  f.put('Component.astro', '---\nconst message: string = "Hello";\n---\n<p>{message}</p>\n');
  const valid = await checkChanged({ root: f.root });
  assert.equal(valid.exitCode, 0, valid.output);
  f.put('Component.astro', '<div set:html={"x"} set:text={"y"} />\n');
  const result = await checkChanged({ root: f.root, hook: true });
  assert.equal(result.exitCode, 2);
  assert.match(result.output, /astro\/no-conflict-set-directives/);
  assert.match(result.output, /Component\.astro/);
  f.put('Component.astro', '<p>Fixed</p>\n');
  assert.equal((await checkChanged({ root: f.root, hook: true })).exitCode, 0);
});

test('dependency or ESLint config edits check unchanged code too and fail on warnings', async (t) => {
  const f = fixture(t);
  f.put('unchanged.mjs', 'console.log("fixture");\n');
  f.commit();
  const path = join(f.root, 'eslint.config.mjs');
  writeFileSync(
    path,
    readFileSync(path, 'utf8').replace(
      "'no-unused-vars': ['error',",
      "'no-console': 'warn',\n      'no-unused-vars': ['error',",
    ),
  );
  assert.equal(changedTargets(f.root).all, true);
  const result = await checkChanged({ root: f.root });
  assert.equal(result.exitCode, 1);
  assert.match(result.output, /no-console/);
  f.git('restore', 'eslint.config.mjs');
  f.put('package.json', '{"type":"module","private":true}');
  assert.equal(changedTargets(f.root).all, true);
});

test('OpenTofu validation copies only configuration, disables backends and never runs a plan or apply', (t) => {
  const f = fixture(t);
  f.put('infra/opentofu/main.tf', 'terraform {}\n');
  f.put('infra/opentofu/.terraform.lock.hcl', '# fixture\n');
  f.put('infra/opentofu/terraform.tfstate', 'private fixture state');
  f.put('infra/opentofu/secret.tfvars', 'private fixture variable');
  f.put('infra/opentofu/.terraform/terraform.tfstate', 'private backend configuration');
  f.put('infra/opentofu/override.tf', 'private override');
  let directory;
  const commands = [];
  const result = validateTofu({
    root: f.root,
    run: (command, args, options) => {
      directory = options.cwd;
      commands.push([command, ...args]);
      assert.ok(existsSync(join(directory, 'main.tf')));
      assert.ok(existsSync(join(directory, '.terraform.lock.hcl')));
      for (const file of [
        'terraform.tfstate',
        'secret.tfvars',
        '.terraform/terraform.tfstate',
        'override.tf',
      ])
        assert.equal(existsSync(join(directory, file)), false);
      assert.equal(options.env.TF_DATA_DIR, join(directory, '.terraform'));
      assert.match(options.env.TF_ENCRYPTION, /enforced = true/);
      assert.equal(options.env.CLOUDFLARE_API_TOKEN, undefined);
      return { status: 0, stdout: '', stderr: '' };
    },
  });
  assert.equal(result.exitCode, 0);
  assert.deepEqual(
    commands.map((command) => command[1]),
    ['fmt', 'init', 'validate'],
  );
  assert.ok(commands[1].includes('-backend=false'));
  assert.ok(commands[1].includes('-lockfile=readonly'));
  assert.equal(existsSync(directory), false);
});

test('removing a Terraform file still triggers validation and validation failures return hook feedback', async (t) => {
  const f = fixture(t);
  f.put('infra/opentofu/main.tf', 'terraform {}\n');
  f.put('infra/opentofu/removed.tf', '# fixture\n');
  f.commit();
  rmSync(join(f.root, 'infra/opentofu/removed.tf'));
  assert.equal(changedTargets(f.root).tofu, true);
  const result = await checkChanged({
    root: f.root,
    hook: true,
    run: () => ({ status: 1, stderr: 'Invalid configuration', stdout: '' }),
  });
  assert.equal(result.exitCode, 2);
  assert.match(result.output, /Invalid configuration/);
});

test('a lint failure still allows the Terraform check to report its own diagnostics', async (t) => {
  const f = fixture(t);
  f.put('broken.mjs', 'missingIdentifier();\n');
  f.put('infra/opentofu/main.tf', 'terraform {}\n');
  const result = await checkChanged({
    root: f.root,
    hook: true,
    run: () => ({ status: 1, stderr: 'Invalid Terraform', stdout: '' }),
  });
  assert.equal(result.exitCode, 2);
  assert.match(result.output, /no-undef/);
  assert.match(result.output, /Invalid Terraform/);
});

test('the registered hook runs from subdirectories and returns CLI diagnostics with exit code 2', (t) => {
  const f = fixture(t);
  mkdirSync(join(f.root, 'scripts'));
  mkdirSync(join(f.root, 'apps'));
  copyFileSync(join(repository, 'scripts/check-changed.mjs'), join(f.root, 'scripts/check-changed.mjs'));
  f.commit();
  const manifest = JSON.parse(readFileSync(join(repository, '.codex/hooks.json'), 'utf8'));
  const hook = manifest.hooks.PostToolUse[0];
  for (const tool of ['apply_patch', 'Bash']) assert.ok(new RegExp(hook.matcher).test(tool));
  f.put('broken.mjs', 'missingIdentifier();\n');
  const invoke = () =>
    spawnSync('sh', ['-c', hook.hooks[0].command], {
      cwd: join(f.root, 'apps'),
      encoding: 'utf8',
      input: JSON.stringify({ hook_event_name: 'PostToolUse', tool_name: 'apply_patch' }),
    });
  const failed = invoke();
  assert.equal(failed.status, 2, failed.stderr);
  assert.match(failed.stderr, /no-undef/);
  f.put('broken.mjs', 'export const fixed=true');
  f.put('Widget.astro', '---\nconst title="Hello"\n---\n<p>{title}</p>');
  f.put('controls [pair].ts', 'export const pair:boolean=true');
  f.put('theme.css', 'p{color:red}');
  f.put('apps/api/generated/ignored.js', 'invalid javascript');
  f.put('data/components/test.json', '{}');
  f.put('README.md', '# Fixture\n\n-   catalogue\n');
  const passed = invoke();
  assert.equal(passed.status, 0, passed.stderr);
  assert.equal(passed.stderr, '');
  const read = (file) => readFileSync(join(f.root, file), 'utf8');
  assert.equal(read('broken.mjs'), 'export const fixed = true;\n');
  assert.match(read('Widget.astro'), /const title = 'Hello';/);
  assert.equal(read('controls [pair].ts'), 'export const pair: boolean = true;\n');
  assert.match(read('theme.css'), /color: red;/);
  assert.equal(read('apps/api/generated/ignored.js'), 'invalid javascript');
  assert.equal(read('data/components/test.json'), '{}\n');
  assert.equal(read('README.md'), '# Fixture\n\n- catalogue\n');
  f.put('broken.mjs', 'export const =');
  const invalid = invoke();
  assert.equal(invalid.status, 2);
  assert.match(invalid.stderr, /Prettier failed/);
  assert.equal(read('broken.mjs'), 'export const =');
});
