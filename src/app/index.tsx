import { Button, Page, Words } from '@traderspost/react-native'
import { useEffect, useState } from 'react'
import { signIn } from '../sign-in'
import { whoIsIt } from '../who'

/** The first screen. Your app starts here: put what it does in place of this. */
export default function Home() {
    const [said, setSaid] = useState('Connecting to TradersPost')
    useEffect(() => {
        whoIsIt(signIn.client).then(
            name => setSaid(`Connected to TradersPost as ${name}.`),
            () => setSaid('TradersPost did not answer. Try again later.'),
        )
    }, [])

    return (
        <Page>
            <Words>{said}</Words>
            <Button label="Sign out" look="plain" onPress={signIn.end} />
        </Page>
    )
}
