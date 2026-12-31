import { startMock } from '@traderspost/mock'
import { createClient } from '@traderspost/sdk'
import { expect, test } from 'vitest'
import { whoIsIt } from '../src/who.ts'

test('it knows who is signed in', async () => {
    const mock = await startMock()
    const client = createClient({ baseUrl: mock.url, token: mock.token })

    expect(await whoIsIt(client)).toBe('Mock account')

    await mock.close()
})
