# Gramps Web plugins

This is where [Gramps Web](https://www.grampsweb.org/) plugins are
published. Add your plugin's repository to `plugins.yaml`, and each of its
releases becomes available to install in Gramps Web 26.12.0 or later.

- [Available plugins](https://www.grampsweb.org/plugins/)
- [Installing plugins](https://www.grampsweb.org/administration/plugins/)
- [Developing plugins](https://www.grampsweb.org/development/plugins/)

> The plugin API is experimental and can still change.

## Publishing a plugin

1. Create your plugin's repository from the
   [plugin template](https://github.com/DavidMStraub/gramps-web-plugin-template),
   then develop and test your plugin as its README describes. The
   repository must be public, contain a `package-lock.json` and have an
   open source licence, such as the template's MIT licence.
2. Publish a GitHub release whose tag is the manifest's `version`, such as
   `1.0.0` or `v1.0.0`.
3. Open a pull request adding your repository to `plugins.yaml`:

   ```yaml
   plugins:
     - repo: owner/repo
   ```

   A check builds and checks your release, and a maintainer reviews the
   plugin once and merges the pull request.

The plugin can then be installed in Gramps Web, and appears in the
[list of plugins](https://www.grampsweb.org/plugins/) within about a day.
To let people know about it, and to get feedback, we suggest opening a
thread in the
[Gramps Web category](https://gramps.discourse.group/c/gramps-web/28) of
the Gramps forum.

From then on, each new release is published within an hour, with its
release notes. Gramps Web offers it as an update, which owners install
themselves; nothing changes in a tree until they do. Releases marked as
pre-releases are not published here.

## What gets published

The workflow builds each release with `npm ci && npm run build` and
publishes its `dist/plugin.js` and `manifest.json` to
<https://plugins.grampsweb.org>:

```
/<owner>/<repo>/<sha>/plugin.js
/<owner>/<repo>/<sha>/manifest.json
/index.json
/withdrawn.json
```

`index.json` lists every plugin with its licence, the translations of its
name and description, and its versions, newest first, each with its commit,
the hash of its code, the plugin API it needs and its release notes. Gramps Web installs the newest version that its plugin API supports.

The checks:

- `plugin.js` must not contain `import` statements or `import()`, since
  Gramps Web checks the file against a hash and nothing it loaded would be
  checked.
- `translations` in the manifest, if present, must be an object by language
  code, such as `de` or `pt_BR`, with a `name`, a `description` or both.
- The release tag must name the manifest's `version`.
- A plugin's `key` is set by its first release and cannot change; each key
  is used by one plugin per mirror.
- A published version is never changed or removed, since trees that
  installed it keep loading it from there. A tag that is moved afterwards
  is ignored.
- A repository that is renamed or transferred, or replaced by another one
  under the same name, is not published until the listing is updated.
- The repository must have an open source licence that GitHub recognises,
  such as MIT, Apache-2.0, the BSD licences, MPL-2.0 or the GPL family
  (see `OPEN_SOURCE_LICENSES` in `mirror.mjs`). Plugins run with their
  users' permissions, so their code must be open to read, and to fix or
  carry on if the author stops.

A release that fails to build or does not pass the checks is left out and
not tried again; the workflow run fails once so the maintainers notice. To
fix it, the author publishes a new release.

Plugin code only runs in the build job, inside a throwaway container,
without token permissions or secrets. The job that publishes only reads
what was built.

## Withdrawing a release

A maintainer withdraws a harmful release by adding it to `plugins.yaml`:

```yaml
withdrawn:
  - repo: owner/repo
    version: '1.2.0' # leave out to withdraw every version
    reason: Deletes notes when opened
```

The files stay published, but `withdrawn.json` lists their hashes, and
Gramps Web refuses to load them and shows the reason instead. Owners are
offered the newest version that is not withdrawn. To withdraw a plugin for
good, also remove it from `plugins`; its withdrawal keeps applying.

## Running your own mirror

A mirror is a repository with a `plugins.yaml` like the one above and this
workflow:

```yaml
name: Mirror
on:
  push:
    branches: [main]
    paths: [plugins.yaml]
  schedule:
    - cron: '17 * * * *'
  workflow_dispatch:
concurrency:
  group: mirror
jobs:
  mirror:
    uses: DavidMStraub/gramps-web-plugins/.github/workflows/build-mirror.yml@v1
    permissions:
      contents: write
    with:
      allow-prereleases: false
      # cname: plugins.example.org
      # homepage: https://example.org/plugins  # where the root page leads
```

After the first run, choose the `gh-pages` branch under Settings → Pages.
Then add the mirror to the frontend config of your Gramps Web:

```js
window.grampsjsConfig = {
  pluginsEnabled: true,
  pluginMirrors: [
    {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
    {name: 'My mirror', url: 'https://<owner>.github.io/<repo>'},
  ],
}
```

Gramps Web loads plugins only from the mirrors in its config.
`pluginMirrors` replaces the default, `https://plugins.grampsweb.org`;
leave that entry out to offer only your own selection. If your server sets
a Content Security Policy, see the
[configuration docs](https://www.grampsweb.org/install_setup/frontend-config/#plugins).
The build job can only read public plugin repositories.

## Checking and testing locally

The checks are on npm as `@gramps-web/plugin-tools`. In a plugin built
from the template, `npm run check` runs them; elsewhere, after building:

```sh
npx @gramps-web/plugin-tools check ../my-plugin
```

To try a mirror locally:

```sh
npx @gramps-web/plugin-tools publish out ../my-plugin owner/my-plugin
npx @gramps-web/plugin-tools serve out 8003
```

With `pluginsEnabled: true` and
`pluginMirrors: [{name: 'Local', url: 'http://localhost:8003'}]` in its
config, a local Gramps Web installs from there.

## Releasing the tools

The checks and scripts are published to npm as `@gramps-web/plugin-tools`.
To release a version, raise `version` in `package.json` and push a tag
`tools-v<version>`. The Release tools workflow tests and stages the
package, and a maintainer approves it under Staged Packages on npmjs.com.
