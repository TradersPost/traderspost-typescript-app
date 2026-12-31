// The setup comes before all else.
import '@traderspost/react-native/setup'
import { C, theme, themed, useStore, Welcome } from '@traderspost/react-native'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import app from '../../app.json'
import { signIn } from '../sign-in'

/** Around every screen: they only open for somebody who is signed in. */
export default function Layout() {
    const [reason, setReason] = useState('')
    useEffect(() => {
        signIn.cameBack().then(setReason)
    }, [])
    useStore(signIn)
    useStore(theme)

    return (
        <SafeAreaProvider>
            <StatusBar style={theme.isLight ? 'dark' : 'light'} />
            <View style={styles.app}>
                {signIn.isSignedIn ? (
                    // Somebody else who signs in starts anew.
                    <Slot key={signIn.id} />
                ) : (
                    <Welcome
                        title={app.expo.name}
                        lead="Say here what your app does."
                        help="You sign in on TradersPost, and this app never sees your password. It can only trade in paper accounts."
                        reason={reason}
                        onSignIn={() => signIn.start()}
                    />
                )}
            </View>
        </SafeAreaProvider>
    )
}

const styles = themed(() =>
    StyleSheet.create({
        app: { flex: 1, backgroundColor: C.page },
    }),
)
