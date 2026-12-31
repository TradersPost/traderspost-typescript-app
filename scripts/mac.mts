// Builds the app for this Mac and runs it: `npm start mac`, or `npm run demo mac` with invented accounts.
// The first build takes some minutes. Later ones only build what changed.
import { type SpawnOptions, spawn, spawnSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Where a debug build looks for its code.
const PORT = 8081
const OUT = 'ios/build/mac'

function run(command: string, args: string[], options: SpawnOptions = {}) {
    const { status } = spawnSync(command, args, {
        stdio: 'inherit',
        ...options,
    })
    if (status !== 0) {
        throw new Error(`"${command} ${args[0]}" did not work.`)
    }
}

if (!existsSync('ios/Pods') || process.argv.includes('--clean')) {
    run('npx', ['expo', 'prebuild', '--platform', 'ios', '--clean'])
}
const workspace = readdirSync('ios').find(name => name.endsWith('.xcworkspace'))
if (workspace === undefined) {
    throw new Error('There is no Xcode workspace in ios/.')
}
const name = workspace.replace('.xcworkspace', '')
console.log('Building for the Mac')
run('xcodebuild', [
    '-quiet',
    ...['-workspace', join('ios', workspace), '-scheme', name],
    ...['-configuration', 'Debug', '-derivedDataPath', OUT],
    ...['-destination', 'platform=macOS,variant=Mac Catalyst'],
    // Signed for this Mac alone. To give it to others, choose your team in Xcode.
    'CODE_SIGN_IDENTITY=-',
    'build',
])

const metro = spawn('npx', ['expo', 'start', '--port', String(PORT)], {
    stdio: 'inherit',
})
metro.on('exit', code => process.exit(code ?? 0))
const isUp = () =>
    fetch(`http://localhost:${PORT}/status`).then(
        ({ ok }) => ok,
        () => false,
    )
while (!(await isUp())) {
    await new Promise(resolve => setTimeout(resolve, 500))
}
run('open', [join(OUT, 'Build/Products/Debug-maccatalyst', `${name}.app`)])
