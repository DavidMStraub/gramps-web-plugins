#!/usr/bin/env node
// The gramps-web-plugin command of @gramps-web/plugin-tools.
//
// Usage: gramps-web-plugin <command> [<arguments>]
//
//   check [<plugin dir>] [--tag <tag>]   check a built plugin like the mirror
//   publish <mirror dir> <plugin dir> <owner/repo> [<tag>]
//                                        add a built plugin to a local mirror
//   serve <mirror dir> [<port>]          serve a local mirror for testing
const SCRIPTS = {check: 'check.mjs', publish: 'publish.mjs', serve: 'serve.mjs'}

const [command, ...args] = process.argv.slice(2)
const script = SCRIPTS[command]
if (!script) {
  console.error(
    `Usage: gramps-web-plugin <${Object.keys(SCRIPTS).join('|')}> [<arguments>]`
  )
  process.exit(1)
}
// each script reads its arguments when it is imported
process.argv = [process.argv[0], script, ...args]
await import(`./${script}`)
