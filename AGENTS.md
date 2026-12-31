# Rules for working on this app

For AI coding agents and for people. It is a trading app on [TradersPost](https://docs.traderspost.io) for iPhone, Android, the Mac and the browser, made with
React Native, Expo and the [TradersPost App Kit](https://github.com/TradersPost/traderspost-app-kit).

## Commands

| Command          | What it does                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| `npm run demo`   | Runs the app in a browser on invented accounts. **Use this while you work.** Add `ios`, `android` or `mac` |
| `npm start`      | Runs it with the accounts of whoever signs in. For the person, not for you                                 |
| `npm test`       | The tests, on invented accounts                                                                            |
| `npm run check`  | Lint, types, tests and a build for each phone. Has to pass before a change is done                         |
| `npm run format` | Formats the code                                                                                           |

`PORT` says where the app listens, 8081 without it.

## Where things are

| File                  | What is in it                                                                          |
| --------------------- | -------------------------------------------------------------------------------------- |
| `src/app/index.tsx`   | **The first screen: the app starts here.** Each file in `src/app/` is a screen         |
| `src/app/_layout.tsx` | What is around every screen: the sign-in                                               |
| `src/sign-in.ts`      | Who is signed in, and `signIn.client`: every call of the API, with types               |
| `src/who.ts`          | The one call of the empty app, with its test in `test/who.test.ts`                     |
| `app.json`            | The name of the app and its IDs. `ios/` and `android/` are made from it and not in git |
| `scripts/run.mts`     | Starts the app, and the invented accounts of `npm run demo`                            |

## Look for a part before you write one

- Screens, lists, order form, chart, option chain: `node_modules/@traderspost/react-native/README.md`
- Accounts, positions, orders, profit and live prices: `node_modules/@traderspost/accounts/README.md`
- Orders and the question before one is sent: add `@traderspost/orders`. A live chart: add `@traderspost/chart`. Take both from the
  [release](https://github.com/TradersPost/traderspost-app-kit/releases/latest) of the App Kit that `package.json` has now
- Any other call: `node_modules/@traderspost/sdk/README.md`
- A whole app made with all of it: https://github.com/TradersPost/traderspost-react-native-demo
- Expo: https://docs.expo.dev. Add a package with `npx expo install <package>`, which picks the version that fits

## Never break these

1. **Never sign in to a real account, and never send an order to one, to try something.** Use `npm run demo`.
2. **Nothing is sent without a yes.** Send orders with `Trader` of `@traderspost/orders` and its `ReviewSheet`, not with `client.orders` yourself.
3. **Never send an order again by yourself.** When there was no answer, the broker may have it. Tell the person to look at their orders.
4. **Ask for real money only when the person chose it.** The app asks for paper trading. `asksForLive` of `Welcome` adds a switch, which is off.
5. **Only the accounts of the person who is signed in.** Never trade for somebody else, and never copy trades between people. TradersPost does not allow it.
6. **No secret in the code or in `.env`.** What is named `EXPO_PUBLIC_` ends up in the app, where anyone can read it. Never store or log the tokens.
7. **No polling.** Read once, then the live stream of `@traderspost/accounts` tells of changes.
8. **A number that is not known is not zero.** Say that it is unknown. Never add up real money and paper, or two currencies.

A change of what the app does comes with a test. A `.ts` file knows nothing of React, so it can be tested without a phone.

## About this app

Nothing yet. Say here what it does, for whom, and what was decided, so that the next agent knows it too.
