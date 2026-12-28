import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const scannedDirs = ['src', 'public', 'scripts', 'tests']
const filePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9]+)*$/
const dirPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const violations = []

const collectViolations = (entryPath, pattern) => {
  if (!pattern.test(entryPath.split(/[\\/]/).pop())) {
    violations.push(entryPath)
  }
}

const walk = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const entryPath = join(dir, entry.name)
    collectViolations(entryPath, entry.isDirectory() ? dirPattern : filePattern)
    if (entry.isDirectory()) {
      walk(entryPath)
    }
  }
}

for (const dir of scannedDirs) {
  if (existsSync(dir)) {
    walk(dir)
  }
}

if (violations.length > 0) {
  console.error('kebab-case naming violations found:')
  for (const violation of violations) {
    console.error(` - ${violation}`)
  }
  process.exit(1)
}
