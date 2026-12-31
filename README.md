# traderspost-typescript-app

**An empty trading app for iPhone, Android, the Mac and the browser, for you and your AI coding agent to build on.** You sign in to
[TradersPost](https://traderspost.io), and the first screen says that it is connected. The rest is yours.

It is one code for all of them, with React Native, Expo and the [TradersPost App Kit](https://github.com/TradersPost/traderspost-app-kit).

## Start

You need [Node](https://nodejs.org) 24 or newer. With the [TradersPost command line](https://github.com/TradersPost/traderspost-cli):

```bash
tp new my-app --yes
```

Without it, choose **Use this template** on GitHub. Then, in the folder of the app:

```bash
npm ci
npm run demo
```

The app opens in your browser, on invented accounts and prices. You need no TradersPost account for it. Choose "Sign in to TradersPost", then "Allow".

## Build your app

Open the folder in your AI coding agent and tell it what the app should do:

```text
Read AGENTS.md first. I want an app that shows my open positions, with a large button to close each one.

Ask me what you need to know, and show me a short plan before you change anything.
Try it with `npm run demo`, never with a real account. When it works, run `npm run check` and show me how it looks.
```

Your app starts in [`src/app/index.tsx`](src/app/index.tsx). A new file in `src/app/` is a new screen. The App Kit has the parts most trading apps need, such as
lists of positions, an order form and a live chart: see [what is in it](https://github.com/TradersPost/traderspost-app-kit/tree/main/packages/react-native#readme).

## Run it

| Command             | Where                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| `npm start`         | In a browser                                                                                      |
| `npm start ios`     | In the iOS simulator. It needs a Mac with [Xcode](https://developer.apple.com/xcode/)             |
| `npm start android` | In an Android emulator that is running, of [Android Studio](https://developer.android.com/studio) |
| `npm start mac`     | As a Mac app. It needs Apple silicon, Xcode and [CocoaPods](https://cocoapods.org)                |

These use your TradersPost account. `npm run demo`, `npm run demo ios` and so on do the same on invented accounts. The first build for a phone or the Mac
takes some minutes. The app has a sign-in of its own, so it does not run in Expo Go.

`tp new my-app --server python` makes the same app with a server of its own. People then sign in through that server, and its address is in `.env`.

**The public API is not open to everyone yet.** Until it is, use `npm run demo`. The [documentation](https://docs.traderspost.io) has the news.

## Before you give it to others

- Change `com.example` in [`app.json`](app.json) to a name that only you have, in all three places. TradersPost sends people back to the app with the `scheme`.
- Give it a name and an icon of its own. The names and logos of TradersPost and of the brokers are trademarks of their owners.
- It asks for trading in paper accounts only. For real money see `asksForLive` of the first screen.

## License

[Apache 2.0](LICENSE)
