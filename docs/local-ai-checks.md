# Local checks after AI edits

Install the locked Node dependencies with `npm ci`. Install the OpenTofu version in [`.opentofu-version`](../.opentofu-version) on `PATH` before editing infrastructure. Provider selection and checksums come from the committed [lock file](../infra/opentofu/.terraform.lock.hcl). See the [infrastructure setup](../infra/README.md#toolchain-and-checks) for the full toolchain and provider-mirror setup used in CI.

```sh
npm run lint          # All maintained Astro, JavaScript and TypeScript
npm run lint:changed  # Only changed code; full lint if dependencies/config changed
npm run check:changed # Format changed sources, lint and check OpenTofu
```

## Codex hook

[`.codex/hooks.json`](../.codex/hooks.json) registers a synchronous `PostToolUse` command for `apply_patch` and `Bash`. Matching shell commands catches edits performed through scripts as well as direct patches. The hook calls [the same local check](../scripts/check-changed.mjs); it does not interpret or execute text from the tool payload.

[Codex project hooks](https://learn.chatgpt.com/docs/hooks) load from trusted project directories. Start or reload a Codex session in this repository after installing the configuration. Hooks are enabled by default in current Codex releases; older clients or clients that disable project hooks need the explicit command instead. `AGENTS.md` requires AI agents to run it after edits regardless of hook support. This repository cannot enable hooks in a client that does not support them or bypass that client's project-trust settings.

The check includes staged, unstaged and untracked changes relative to `HEAD`. A clean tree exits immediately. Catalogue and documentation edits now run Prettier; they still skip ESLint and OpenTofu unless another changed file requires those checks. Deleted files are skipped. Dependency or ESLint configuration edits lint the whole repository. ESLint uses its content cache under ignored `.cache/`; build output, generated catalogue assets, browser reports, local caches and dependencies are excluded. Failures and warnings return diagnostics to the agent, with exit code **2** in hook mode so Codex can act on the feedback. Ordinary command failures return **1**.

Prettier runs before ESLint on changed Astro, JavaScript, TypeScript, CSS, JSON (including JSONC/JSON5) and Markdown (including MDX) files. It uses the same project configuration, Astro plugin and [ignore file](../.prettierignore) as `npm run format`, including the strict JSON override for `wrangler.jsonc` and exclusions for the generated OpenAPI file and lockfile. It writes the working copy only and leaves the Git index alone. Review and stage formatted edits before committing. The formatter caches by content. Even a read-only shell command triggers the hook for outstanding changes. Use `npm run lint:changed` for a read-only lint check.

## Terraform checks

Changes to `.tf` or `.tf.json` files, the OpenTofu version or the provider lock trigger validation of the current root module, `infra/opentofu/`. Deleting a Terraform file also triggers validation. If the repository gains an independent root module, extend the hook's module selection before relying on its checks for that module.

The checker copies configuration and the lock file to a temporary directory, excluding initialized backend data, state, plans, local variable files and overrides. It removes inherited provider/backend credentials and CLI argument overrides, uses the same public test-only encryption-key approach as credential-free CI, and runs:

```sh
tofu fmt -check -recursive -no-color
tofu init -backend=false -lockfile=readonly -input=false -no-color
tofu validate -no-color
```

Provider packages use a local cache at `.cache/tofu/providers/`; the first run may download the locked provider. An existing `TF_CLI_CONFIG_FILE` provider mirror is respected. Missing tools/providers, invalid configuration and failed initialization are reported rather than silently skipped. Temporary initialization data is removed afterwards. Validation never connects to the R2 state backend or performs a plan/apply. The full CI infrastructure checks still run mocked tests and the isolated locking/encryption probe.

## CI and contribution conventions

The application CI job runs `npm run lint` before its build and tests. Local hooks give earlier feedback; CI still checks the committed revision independently. Website deployment remains manual and depends on successful CI for the same commit.

Conventional Commits remain required in [the contributor instructions](../AGENTS.md#commit-messages-and-pull-requests). CI no longer validates commit subjects or PR titles, and PR title edits alone do not trigger a run.
