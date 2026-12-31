// Runs the app: `npm start` in a browser, or `npm start ios`, `android` or `mac`.
// `npm run demo` does the same against invented accounts and prices, without a TradersPost account.
// PORT says where it listens. MOCK_PORT does so for the invented accounts.
// An app with a server of its own has the address of it in `.env`. The invented accounts are then behind that server.

import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { startMock } from '@traderspost/mock'

const [where = 'web', ...more] = process.argv
    .slice(2)
    .filter(word => word !== '--demo')
const port = process.env.PORT ? ['--port', process.env.PORT] : []
const RUN: Record<string, string[]> = {
    web: ['npx', 'expo', 'start', '--web', ...port],
    ios: ['npx', 'expo', 'run:ios', ...port],
    android: ['npx', 'expo', 'run:android', ...port],
    mac: ['node', 'scripts/mac.mts'],
}
const [command, ...args] = RUN[where] ?? []
if (command === undefined) {
    throw new Error(`Say web, ios, android or mac, not "${where}".`)
}

if (existsSync('.env')) {
    process.loadEnvFile()
}
const env = { ...process.env }
const addresses = [env.EXPO_PUBLIC_TRADERSPOST_API]
if (process.argv.includes('--demo')) {
    // Without accounts of your own here, it has a few to start with: see `startMock({ accounts: [...] })`.
    // A server of your own looks for them at 8898. Without one any free port will do.
    const mock = await startMock({
        port: Number(process.env.MOCK_PORT ?? (addresses[0] ? 8898 : 0)),
    })
    env.EXPO_PUBLIC_TRADERSPOST_API ??= mock.url
    addresses.push(mock.url)
    console.log('The accounts and prices are invented. Nothing is real.')
}
if (where === 'android') {
    // An Android phone has a localhost of its own. Do this again when the emulator was started after it.
    const sdk =
        process.env.ANDROID_HOME ?? join(homedir(), 'Library/Android/sdk')
    for (const address of addresses) {
        const { hostname, port } = new URL(address || 'https://none')
        if (['localhost', '127.0.0.1'].includes(hostname)) {
            spawnSync(
                join(sdk, 'platform-tools/adb'),
                ['reverse', `tcp:${port}`, `tcp:${port}`],
                { stdio: 'inherit' },
            )
        }
    }
}
const app = spawn(command, [...args, ...more], { stdio: 'inherit', env })
app.on('exit', code => process.exit(code ?? 0))
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => app.kill(signal))
}
