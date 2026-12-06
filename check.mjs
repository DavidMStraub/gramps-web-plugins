// Checks a built plugin the way the mirror does, for a plugin's own CI.
//
// Usage: gramps-web-plugin check [<plugin dir>] [--tag <tag>]
//
// With --tag, also checks that the release tag names the manifest's version.
import {join} from 'node:path'
import {checkPlugin, tagMatchesVersion} from './mirror.mjs'

const args = process.argv.slice(2)
const tagIndex = args.indexOf('--tag')
const tag = tagIndex === -1 ? null : args[tagIndex + 1]
// the plugin directory is the argument that is neither --tag nor its value
const pluginDir =
  args.find(
    (arg, i) => i !== tagIndex && (tagIndex === -1 || i !== tagIndex + 1)
  ) ?? '.'

try {
  const {manifest} = await checkPlugin({
    codePath: join(pluginDir, 'dist', 'plugin.js'),
    manifestPath: join(pluginDir, 'manifest.json'),
  })
  if (tag && !tagMatchesVersion(tag, manifest.version)) {
    throw new Error(
      `the tag ${tag} does not match the manifest's version ${manifest.version}`
    )
  }
  console.log(`${manifest.key} ${manifest.version} passes the mirror's checks`)
} catch (error) {
  console.error(`Error: ${error.message}`)
  process.exit(1)
}
