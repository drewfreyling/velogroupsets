import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, lstatSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const codeExtension = /\.(?:astro|[cm]?[jt]s)$/;
const formatExtension = /\.(?:astro|[cm]?[jt]s|css|json[5c]?|mdx?|markdown)$/;
const lintInputs = new Set(['package.json', 'package-lock.json', 'eslint.config.mjs']);

export function changedTargets(root = projectRoot) {
  const git = (args) =>
    execFileSync('git', args, { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  const changed = [
    ...new Set([
      ...git(['diff', '--name-only', '-z', 'HEAD', '--']),
      ...git(['ls-files', '--others', '--exclude-standard', '-z']),
    ]),
  ];
  const sources = changed.filter(
    (file) => formatExtension.test(file) && lstatSync(join(root, file), { throwIfNoEntry: false })?.isFile(),
  );
  return {
    sources,
    all: changed.some((file) => lintInputs.has(file)),
    tofu: changed.some(
      (file) =>
        /\.tf(?:\.json)?$/.test(file) ||
        file === '.opentofu-version' ||
        file === 'infra/opentofu/.terraform.lock.hcl',
    ),
    files: sources.filter((file) => codeExtension.test(file)),
  };
}

function formatChanged(root, sources) {
  if (!sources.length) return '';
  const cli = join(root, 'node_modules/prettier/bin/prettier.cjs');
  const result = spawnSync(
    process.execPath,
    [cli, '--write', '--cache', '--cache-strategy', 'content', '--log-level', 'warn', '--', ...sources],
    { cwd: root, encoding: 'utf8' },
  );
  if (result.status === 0) return '';
  return (
    'Post-edit Prettier failed. Check the syntax and installed dependencies.\n' +
    (result.error?.message || result.stderr || result.stdout)
  );
}

export async function lintChanged({ root = projectRoot, hook = false } = {}) {
  try {
    const targets = changedTargets(root);
    // Catalogue-only and documentation-only edits need no ESLint dependencies.
    if (!targets.all && targets.files.length === 0) return { exitCode: 0, output: '' };
    const { ESLint } = await import('eslint');
    const eslint = new ESLint({
      cwd: root,
      cache: true,
      cacheStrategy: 'content',
      cacheLocation: join(root, '.cache/eslint-hook/'),
    });
    const files = targets.all
      ? ['.']
      : (
          await Promise.all(
            targets.files.map(async (file) => ((await eslint.isPathIgnored(join(root, file))) ? null : file)),
          )
        ).filter(Boolean);
    if (files.length === 0) return { exitCode: 0, output: '' };
    const results = await eslint.lintFiles(files);
    const failed = results.some((result) => result.errorCount > 0 || result.warningCount > 0);
    if (!failed) return { exitCode: 0, output: '' };
    const formatter = await eslint.loadFormatter('stylish');
    return {
      exitCode: hook ? 2 : 1,
      output: `Post-edit lint failed. Fix these diagnostics before continuing; run npm run lint to check the whole repository.\n${await formatter.format(results)}`,
    };
  } catch (error) {
    return {
      exitCode: hook ? 2 : 1,
      output: `Post-edit lint could not run: ${error.message}\nInstall the locked dependencies with npm ci, then run npm run lint.`,
    };
  }
}

// A public test-only key satisfies the enforced encryption configuration.
// This directory never contains remote state, plans, backend credentials or user data.
const validationEncryption = `
key_provider "pbkdf2" "state_key" { passphrase = "${'0'.repeat(64)}" }
method "aes_gcm" "encrypted" { keys = key_provider.pbkdf2.state_key }
state {
  method = method.aes_gcm.encrypted
  enforced = true
}
plan {
  method = method.aes_gcm.encrypted
  enforced = true
}
`;

export function validateTofu({ root = projectRoot, run = spawnSync } = {}) {
  const directory = mkdtempSync(join(tmpdir(), 'velogroupsets-tofu-check-'));
  try {
    const source = join(root, 'infra/opentofu');
    cpSync(source, directory, {
      recursive: true,
      // Do not copy initialized backends, local secrets, state, plans or overrides.
      filter: (path) =>
        statSync(path).isDirectory()
          ? !['.terraform', '.git'].includes(path.split(/[\\/]/).at(-1))
          : /(?:\.tf(?:\.json)?|\.terraform\.lock\.hcl)$/.test(path) &&
            !/(?:^|[/\\])(?:override|[^/\\]+_override)\.tf(?:\.json)?$/.test(path),
    });
    const env = { ...process.env };
    for (const key of Object.keys(env)) {
      if (/^(?:TF_CLI_ARGS|TF_LOG|TF_VAR_|CLOUDFLARE_|AWS_|R2_|TOFU_ENCRYPTION_PASSPHRASE$)/.test(key))
        delete env[key];
    }
    const cache = join(root, '.cache/tofu/providers');
    mkdirSync(cache, { recursive: true });
    Object.assign(env, {
      TF_DATA_DIR: join(directory, '.terraform'),
      TF_PLUGIN_CACHE_DIR: cache,
      TF_INPUT: 'false',
      TF_IN_AUTOMATION: 'true',
      TF_WORKSPACE: 'default',
      TF_ENCRYPTION: validationEncryption,
      AWS_EC2_METADATA_DISABLED: 'true',
    });
    for (const args of [
      ['fmt', '-check', '-recursive', '-no-color'],
      ['init', '-backend=false', '-lockfile=readonly', '-input=false', '-no-color'],
      ['validate', '-no-color'],
    ]) {
      const result = run('tofu', args, { cwd: directory, env, encoding: 'utf8', timeout: 90_000 });
      if (result.error || result.status !== 0) {
        return {
          exitCode: 1,
          output: `Post-edit OpenTofu ${args[0]} failed. Fix the configuration and run npm run check:changed again.\n${result.error?.message || ''}${result.stdout || ''}${result.stderr || ''}`,
        };
      }
    }
    return { exitCode: 0, output: '' };
  } catch (error) {
    return {
      exitCode: 1,
      output: `Post-edit OpenTofu validation could not run: ${error.message}\nInstall the version in .opentofu-version and the locked provider; see infra/README.md.`,
    };
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

export async function checkChanged({
  root = projectRoot,
  lintOnly = false,
  hook = false,
  format = false,
  run,
} = {}) {
  // Keep lint and infrastructure diagnostics available even after a formatting error.
  let formatting = '';
  try {
    if (format && !lintOnly) formatting = formatChanged(root, changedTargets(root).sources);
  } catch (error) {
    formatting = error.message;
  }
  const lint = await lintChanged({ root });
  let tofu = { exitCode: 0, output: '' };
  try {
    if (!lintOnly && changedTargets(root).tofu) tofu = validateTofu({ root, run });
  } catch (error) {
    tofu = { exitCode: 1, output: error.message };
  }
  const failed = formatting || lint.exitCode || tofu.exitCode;
  return {
    exitCode: failed ? (hook ? 2 : 1) : 0,
    output: [formatting, lint.output, tofu.output].filter(Boolean).join('\n'),
  };
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const { exitCode, output } = await checkChanged({
    format: process.argv.includes('--format'),
    hook: process.argv.includes('--hook'),
    lintOnly: process.argv.includes('--lint-only'),
  });
  if (output) process.stderr.write(`${output}\n`);
  process.exitCode = exitCode;
}
