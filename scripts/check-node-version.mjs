// Stops `yarn install` on any Node.js version other than the one in package.json "engines".
// Yarn does not enforce "engines" by itself, so this script does it.
import { readFileSync } from 'node:fs'

const { engines } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const wanted = engines.node
const current = process.versions.node

if (current !== wanted) {
  console.error(`This project needs Node.js ${wanted}, but this is ${current}.`)
  console.error(`Install Node.js ${wanted} (see .nvmrc) and run the install again.`)
  process.exit(1)
}
