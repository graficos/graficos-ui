# Contributing

`g-*` is a personal-first design system. Issues and pull requests are welcome.
Keep changes small, keep the existing package structure, and run `pnpm check`
before opening a pull request.

## Adding a package

1. Create `packages/g-<name>/` by copying a simple package such as
   `packages/g-button/`:

   ```text
   packages/g-<name>/
     package.json
     tsconfig.json
     README.md
     src/
       <Name>.vue
       index.ts
       style.css
       types.ts        # only when public types are needed
   ```

2. In `package.json`:

   - Set `"name": "@graficos/g-<name>"` and `"version": "0.0.0"`.
     Changesets bumps a new package to `0.1.0` on its first minor changeset.
   - Keep `"license": "MIT"`, `"type": "module"`,
     `"publishConfig": { "access": "public" }`, the `exports`, `files` and
     `sideEffects` fields from the copied package.
   - Set `repository.directory` to `packages/g-<name>`.
   - Keep `"@graficos/g-theme": "workspace:^"` in `dependencies` and add any
     atom packages the component composes, also with `workspace:^`.
   - Keep `"vue": "^3.5.0"` in `peerDependencies`.

3. Add the source:

   - `src/index.ts` imports `./style.css`, exports the named `G<Name>` and the
     default export, and re-exports public types.
   - `src/style.css` imports `@graficos/g-theme/tokens.css`, plus the atom
     stylesheets a block composes, and keeps the `.g-*` rules inside
     `@layer components`.
   - Inline small SVGs in the component; do not add Iconify as a dependency.
   - Keep attrs on the element that should receive them and document that in
     the package README.

4. Add `README.md` with install, import, usage, props, events, slots and notes.

5. Wire the package into the repo:

   - Add `"@graficos/g-<name>": "workspace:*"` to the root `package.json`
     `devDependencies` and the playground `dependencies` in
     `playground/package.json`.
   - Import `@graficos/g-<name>/style.css` in `playground/src/main.ts`.
   - Add `'g-<name>'` to the `packages` array in `playground/vite.config.ts`.
   - Add `playground/src/demos/<Name>Demo.vue` and a registry entry in
     `playground/src/registry.ts` with the correct daisyUI group, install
     command, import, demo, examples, props and notes.
   - Update the package list and count in
     `playground/src/pages/IntroductionPage.vue` and the package table in
     `README.md`.
   - Run `pnpm install` to update `pnpm-lock.yaml`.

6. Add tests in `test/components.test.ts` and add the component and its types
   to `test/types.ts`. `test/packages.test.ts` automatically checks that every
   package builds with JS, types and tokenised CSS.

7. Add a changeset with the CLI:

   ```bash
   pnpm changeset
   ```

   Pick the new package and choose **minor**. Write a short user-facing
   summary. This creates a `.changeset/*.md` file.

8. Run the checks:

   ```bash
   pnpm check
   ```

9. Commit on a branch, push it, open a pull request to `main` and merge it
   after CI passes. The Publish workflow then opens or updates the
   **Version Packages** pull request. Merge that pull request to run the pack
   and publish jobs.

## First publish bootstrap

A new package needs one manual publish before trusted publishing can be
configured. npm only allows a trusted publisher to be added to a package that
already exists on the registry.

After the **Version Packages** pull request is merged and the package is at
`0.1.0` on `main`, run this from the repo root in an interactive terminal:

```bash
git switch main
git pull --ff-only
pnpm install --frozen-lockfile
pnpm build
pnpm --dir packages/g-<name> publish --access public --no-git-checks
```

Important:

- Use `pnpm publish`, not `npm publish`. `npm publish` leaves
  `"workspace:^"` in the tarball, which breaks consumers. `pnpm publish`
  rewrites workspace dependencies to their real version ranges.
- `--no-git-checks` lets the publish run without a clean release branch or tag.
- You need an interactive terminal because npm asks for an OTP or web auth
  when the account requires 2FA.
- A previously unpublished version number cannot be reused. If a bad tarball
  was published, bump the package to the next patch version with a pull
  request and publish that version instead.
- The GitHub Publish workflow fails with `404 Not Found` on this first run
  because there is no trusted publisher yet. That is expected; the manual
  publish creates the package.

Verify the published metadata after the manual publish:

```bash
npm view @graficos/g-<name>@<version> dependencies --json
```

Every dependency must be a real range such as `"^0.2.0"`, not
`"workspace:^"`.

## Configure the trusted publisher (CLI)

Once the package exists on npm, add its GitHub Actions trusted publisher with
the `npm trust` CLI. Requirements: npm `11.15.0` or newer, write access to the
package, 2FA enabled on the npm account, and an interactive terminal for the
OTP.

```bash
npm trust github @graficos/g-<name> \
  --repo graficos/graficos-ui \
  --file publish.yml \
  --allow-publish \
  -y
```

Use these exact values:

- `--repo graficos/graficos-ui`
- `--file publish.yml` (filename only, not the full path)
- `--allow-publish` (new configurations may default to stage publish only)

Verify the configuration:

```bash
npm trust list @graficos/g-<name>
```

It should report:

```text
type: github
file: publish.yml
repository: graficos/graficos-ui
permissions: publish, stage publish
```

Notes:

- Existing trusted publisher connections cannot be edited. If a field is
  wrong, revoke and recreate it:

  ```bash
  npm trust revoke @graficos/g-<name> --id=<id>
  npm trust github @graficos/g-<name> \
    --repo graficos/graficos-ui \
    --file publish.yml \
    --allow-publish \
    -y
  ```

- A new trusted publisher must complete a successful publish within 2 days or
  it expires and must be recreated.
- `.github/workflows/publish.yml` already requests `id-token: write` on the
  `publish` job, and `package.json` points at `graficos/graficos-ui`. Keep both
  when copying or changing the workflow.
- After the first successful OIDC publish, optionally open the package settings
  on npmjs.com and set **Publishing access** to **Require two-factor
  authentication and disallow tokens**. Trusted publishing continues to work.

## Releasing an existing package

1. Make the change and run `pnpm check`.
2. Run `pnpm changeset`, pick the affected packages and choose the bump.
3. Open and merge the pull request to `main`.
4. Merge the **Version Packages** pull request opened by the Publish workflow.
5. The Publish workflow runs `changesets/action/publish@v2` through OIDC and
   publishes the packed packages. Do not publish manually from a workstation
   for existing packages.

## Playground deploy

Merging to `main` with changes under `playground/`, `packages/` or the lockfile
deploys the playground Worker (`ui.graficos.net`) with
`.github/workflows/deploy.yml`. Set the repository secret with the CLI:

```bash
gh secret set CLOUDFLARE_API_TOKEN -R graficos/graficos-ui
```

`CLOUDFLARE_ACCOUNT_ID` is pinned in the workflow. Use a Cloudflare API token
from the **Edit Cloudflare Workers** template,
scoped to the graficos account and the `graficos.net` zone (Workers Scripts
Edit, Workers Routes Edit, Account Settings Read). Manual fallback:

```bash
pnpm --dir playground run deploy
```
