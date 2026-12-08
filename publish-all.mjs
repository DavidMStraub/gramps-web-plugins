// Publishes the releases the build jobs produced into the mirror's site.
//
// Usage: node publish-all.mjs <site dir> <artifacts dir> <plan.json>
//          <listing.json>
//
// Fails at the end if a release was left out or the plan had errors, after
// publishing the others.
import {readFileSync} from 'node:fs'
import {publishAll, readListing, readWithdrawals} from './mirror.mjs'

const [mirrorDir, artifactsDir, planPath, listingPath] = process.argv.slice(2)
const plan = JSON.parse(readFileSync(planPath, 'utf8'))
const listing = JSON.parse(readFileSync(listingPath, 'utf8'))
const listed = readListing(listing)
const withdrawals = readWithdrawals(listing)
const errors = await publishAll({
  mirrorDir,
  artifactsDir,
  plan,
  listed,
  withdrawals,
})
errors.forEach(message => console.error(`Error: ${message}`))
process.exit(errors.length > 0 ? 1 : 0)
