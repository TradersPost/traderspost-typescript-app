import { AppSignIn } from '@traderspost/react-native/sign-in'
import app from '../app.json'

/** Who is signed in, and `signIn.client`: the client of the TradersPost SDK for them. */
export const signIn = new AppSignIn({
    // `npm run demo` sets the variable, to the address of the invented accounts. With a server of your own it is the address of that.
    api:
        process.env.EXPO_PUBLIC_TRADERSPOST_API ?? 'https://api.traderspost.io',
    // People see the name when they allow the app.
    appName: app.expo.name,
    // TradersPost sends the person back to the app with it, so only your app may have it.
    scheme: app.expo.scheme,
})
