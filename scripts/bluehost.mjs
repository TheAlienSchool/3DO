// Builds the site and packs it into one file for Bluehost's File Manager.
// Run with: npm run bluehost
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
process.chdir(root)
const PACKAGE = 'threedaysoff-upload.tar.gz'
const run = (command, args) => {
  const { status, error } = spawnSync(command, args, { stdio: 'inherit' })
  if (error || status !== 0) {
    console.error(`\nStopped: ${error ? error.message : 'the step above did not finish'}. Nothing was packed.`)
    process.exit(1)
  }
}

for (const old of ['.next', 'out', PACKAGE]) {
  try {
    rmSync(old, { recursive: true, force: true })
  } catch (error) {
    console.error(`Could not clear ${old} (${error.code}). Stop the local site with Ctrl + C, then try again.`)
    process.exit(1)
  }
}
run(process.execPath, [join('node_modules', 'next', 'dist', 'bin', 'next'), 'build'])

const files = readdirSync('out', { recursive: true }).map(String).filter((file) => statSync(join('out', file)).isFile())
const has = new Set(files.map((file) => '/' + file.replaceAll('\\', '/')))
const warnings = []

if (!has.has('/index.html') || !has.has('/.htaccess')) {
  console.error('\nStopped: the build is missing index.html or .htaccess. Nothing was packed.')
  process.exit(1)
}

// The Lantern needs the public key, which is read while building
const text = files.filter((file) => /\.(js|html|css)$/.test(file)).map((file) => readFileSync(join('out', file), 'utf8'))
const tokens = text.join('\n').match(/eyJ[\w-]+\.[\w-]+\.[\w-]+|sb_(?:publishable|secret)_[\w-]+/g) || []
const role = (token) => {
  if (token.startsWith('sb_')) return token.startsWith('sb_secret_') ? 'service_role' : 'anon'
  try {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString()).role
  } catch {
    return undefined
  }
}
if (tokens.some((token) => role(token) === 'service_role')) {
  console.error('\nSTOPPED: a secret Supabase key was built into the site. Do not upload the out folder.')
  console.error('Put the public key in .env.local instead, then run this again. Nothing was packed.')
  process.exit(1)
}
if (!tokens.some((token) => role(token) === 'anon')) {
  warnings.push('No Supabase key found in .env.local, so every Lantern will stay an ember.')
}

const wanted = new Set(text.flatMap((body) => body.match(/\/(?:images|videos|captions)\/[\w./-]+\.\w+/g) || []))
for (const file of wanted) if (!has.has(file)) warnings.push(`Missing from public: ${file}`)

run('tar', ['-czf', PACKAGE, '-C', 'out', '.'])

console.log(`\nReady: ${PACKAGE} (${(statSync(PACKAGE).size / 1e6).toFixed(1)} MB, ${files.length} files)`)
if (warnings.length) console.log(`\nWorth knowing before you upload:\n${warnings.map((warning) => `- ${warning}`).join('\n')}`)
console.log('\nNext: docs/BLUEHOST_GUIDE.md, step 3.')
