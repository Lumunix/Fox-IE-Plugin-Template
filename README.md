<p align="center">
  <img src="static/FOXIE-trimmed-rainbow.gif" alt="Fox-IE" width="256" height="256" />
</p>

<h1 align="center">FOX-IE Plugin Template</h1>

<p align="center"><strong>Starter repository for building a FOX-IE add-on.</strong></p>

Starter repository for building an add-on for [FOX-IE](https://github.com/Fox-IE/Fox-IE), a modular social platform. A FOX-IE plugin can add a new **post type** that appears in the shared feed (with its own card content and composer action) **and** its own pages and APIs under `/<id>`, all through the `@fox-ie/sdk` package.

This template ships a working example plugin, **Highlights**:

| Surface | What the example does |
| --- | --- |
| Composer action | Adds **Highlight** under **Content** in the post composer with a headline field |
| Feed card | Renders the headline inside the card center; FOX-IE keeps the author header, tags, and engagement row |
| Plugin page | `/example` lists recent highlights |
| API | `GET /example/api/highlights` returns recent highlights as JSON |
| Database | Owns the `example.highlights` table (its own Postgres schema and migration history) |
| Post events | Hides a highlight when a moderator removes the post and restores it when the post is restored |

## Table of contents

- [How plugins fit into FOX-IE](#how-plugins-fit-into-fox-ie)
- [Create your plugin](#create-your-plugin)
- [Rename checklist](#rename-checklist)
- [Project layout](#project-layout)
- [Develop against a local FOX-IE](#develop-against-a-local-fox-ie)
- [Checks and tests](#checks-and-tests)
- [Rules for external plugins](#rules-for-external-plugins)
- [Getting your plugin included](#getting-your-plugin-included)
- [License](#license)

## How plugins fit into FOX-IE

```mermaid
flowchart LR
  subgraph Plugin["Your plugin (this repo)"]
    M["src/plugin.ts<br/>manifest"]
    S["src/plugin.server.ts<br/>composer + events + cardData"]
    C["src/plugin.client.ts<br/>card + composer form"]
    R["src/routes/<br/>pages + APIs"]
    D["drizzle/<br/>own schema"]
  end
  SDK["@fox-ie/sdk"]
  subgraph Host["FOX-IE host"]
    Feed["Feed + post focus"]
    Composer["Post composer"]
    Pages["/&lt;id&gt; routes"]
    DB[("Postgres")]
  end
  M --> SDK
  S --> SDK
  C --> SDK
  R --> SDK
  SDK --> Feed
  SDK --> Composer
  SDK --> Pages
  D --> DB
```

- **`src/plugin.ts`** is the client-safe manifest (`definePlugin`): id, route prefix, card height, and composer actions.
- **`src/plugin.server.ts`** holds server hooks (`definePluginServer`): composer submission, post events, optional `cardData`, and optional profile or Settings links.
- **`src/plugin.client.ts`** holds the Svelte card and composer form (`definePluginClient`). FOX-IE lazy-loads it only when a post of this type is on screen.
- **`src/routes/`** is copied into the host at `src/routes/<id>/` at build time.
- **`drizzle/`** contains migrations for the plugin's own Postgres schema. FOX-IE runs them with `npm run db:migrate`.

Posts created by a plugin are ordinary FOX-IE posts. They keep likes, comments, reposts, tags, moderation, search, and account export. If the plugin is disabled, its posts still render using the plain-text `fallbackText` returned at publish time.

## Create your plugin

1. Select **Use this template** on GitHub to create a new repository.
2. Clone your new repository and complete the [rename checklist](#rename-checklist).
3. Install dependencies with `npm install`.
4. Run `npm run check` and `npm test`.

## Rename checklist

The plugin id ties everything together. It must be lowercase letters, digits, and hyphens, start with a letter, and not collide with FOX-IE routes or packages (`mod`, `store`, `creator`, `api`, `core`, `ui`, `sdk`).

Replace `example` with your id and `@your-scope/foxie-plugin-example` with your package name in:

| Where | What to change |
| --- | --- |
| `package.json` | `name`, `description`, `foxie.id`, and `foxie.riskAllowances` reasons |
| `src/plugin.ts` | `id`, `enabledEnv` (`pluginEnabledEnvKey('<id>')`), `routePrefix` (`/<id>`), composer actions |
| `src/plugin.server.ts`, `src/plugin.client.ts` | Export names, embed `ctaUrl` (must stay under `/<id>`) |
| `src/lib/server/log.ts` | `createPluginLogger('<id>')` (logs go to the `fox-ie-<id>` service) |
| `src/lib/server/db/schema.ts` | `pgSchema('<id>')` |
| `drizzle/0000_*.sql` | `CREATE SCHEMA "<id>"` and every `"<id>".` table reference |
| `drizzle.config.ts` | `schemaFilter` and `migrations.table` (`__drizzle_migrations_<id>`) |
| `src/routes/**` | Imports of `@your-scope/foxie-plugin-example/...` |
| `tsconfig.json`, `vitest.config.ts` | Self-import path alias |

The host enable toggle is derived from the id: `FOX_IE_PLUGIN_<ID>_ENABLED=true`, where `<ID>` is the id uppercased with hyphens as underscores (for example `my-poll` → `FOX_IE_PLUGIN_MY_POLL_ENABLED`).

## Project layout

```
src/
  plugin.ts                      Client-safe manifest
  plugin.server.ts               Server hooks (composer, post events)
  plugin.client.ts               Card + composer form components
  lib/
    highlight.ts                 Shared validation (client + server)
    components/                  Svelte components (Skeleton UI classes)
    server/                      Server-only modules (database, logger)
  routes/                        Pages and APIs served under /<id>
  tests/                         Plugin-level tests
drizzle/                         SQL migrations for the plugin schema
```

Routes import plugin modules by **package name** (for example `@your-scope/foxie-plugin-example/lib/server/highlights`), never by relative path, because they run from the host's `src/routes/<id>/` folder.

## Develop against a local FOX-IE

The FOX-IE repository includes a harness that links a plugin checkout into a running host without editing host files:

```bash
# In the FOX-IE checkout (local stack: repoutils dev setup, npm run seed)
npm run plugin:dev -- ../my-foxie-plugin --migrate
```

The harness runs `foxie-plugin-check`, links the package, enables `FOX_IE_PLUGIN_<ID>_ENABLED`, syncs routes, applies the plugin migrations (`--migrate`), and starts `npm run dev`. Edits to `src/routes/` reload automatically. Stopping the dev server unlinks the plugin and restores the host's generated files. `--build` runs a production build instead of the dev server.

## Checks and tests

| Command | What it checks |
| --- | --- |
| `npm run check` | `foxie-plugin-check` (SDK-only imports, compatible `sdkVersion`, risk scan) and `svelte-check` |
| `npm test` | Unit tests, hook tests with mocked storage, and an axe WCAG 2.1 AA scan of the card and composer form |

CI (`.github/workflows/ci.yml`) runs both on every push and pull request. It installs `@fox-ie/sdk` from private GitHub Packages with `FOX_IE_PACKAGES_TOKEN` or the Actions `GITHUB_TOKEN` after `@fox-ie/sdk` grants this repository read access. When Packages access is unavailable, CI checks out Fox-IE with `FOX_IE_REPO_TOKEN` or `FOX_IE_PACKAGES_TOKEN`, builds the SDK, and installs that build. Outside clones set a packages-read token and `@fox-ie:registry=https://npm.pkg.github.com`.

## Rules for external plugins

- Import FOX-IE code only from `@fox-ie/sdk`, `@fox-ie/sdk/server`, and `@fox-ie/sdk/ui`.
- Keep database access inside the plugin's own Postgres schema. Reference core tables only through foreign keys to `public.posts` and `public.users`.
- Declare every risky capability (database driver, filesystem, child processes, sockets, foreign environment variables) in `foxie.riskAllowances` with a reason; `foxie-plugin-check` fails otherwise.
- Read only environment variables prefixed with `FOX_IE_PLUGIN_<ID>_`.
- Links in embeds and notifications must stay under `/<id>` or the plugin's own host. Card media must come from FOX-IE media storage.
- Card content uses Skeleton UI classes and theme tokens so it matches every FOX-IE theme. Keep it within `cardMinHeight` to avoid layout shift.
- Treat composer data as untrusted input: validate it again in `onComposerSubmit`.
- Interactive controls need accessible names. The included axe test must pass.
- Hooks have time budgets (composer submit 5 s, post events 2 s, batched `cardData` 250 ms per feed request). Slow or failing hooks are logged and skipped; they never block core.

## Getting your plugin included

A FOX-IE operator includes a plugin by installing it as an npm dependency, adding its package name to `foxie.plugins.json`, setting `FOX_IE_PLUGIN_<ID>_ENABLED=true`, running `npm run db:migrate`, and rebuilding. Before inclusion, the FOX-IE maintainers review the plugin against the security checklist in the FOX-IE plugin SDK documentation, including the permissions and risk allowances it declares, its database migrations, and its tests.

To request review, open an issue in the FOX-IE repository with a link to your plugin repository, its CI status, and a short description of what it adds to the feed and to `/<id>`.

## License

[MIT](LICENSE)
