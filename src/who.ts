import type { TradersPostClient } from '@traderspost/sdk'

/** The name of the TradersPost account that is signed in. */
export async function whoIsIt(client: TradersPostClient): Promise<string> {
    const { name } = await client.account.get()

    return name
}
