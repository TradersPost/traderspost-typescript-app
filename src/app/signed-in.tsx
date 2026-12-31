import { Redirect } from 'expo-router'

/** Android also opens this address when TradersPost sends the person back. `signIn` has the answer already. */
export default function SignedIn() {
    return <Redirect href="/" />
}
