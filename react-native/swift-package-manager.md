> For AI agents: the complete documentation index is available at https://python-mobile.github.io/llms.txt, the full documentation bundle is available at https://python-mobile.github.io/llms-full.txt.

# Swift Package Manager

React Native 0.88 and later can build an iOS app without CocoaPods. This library supports that, and has nothing to set
up.

## Move an app to it

```bash
npx react-native spm add --deintegrate
```

From then on, open the `.xcodeproj` in place of the `.xcworkspace`.

## When to run `spm update`

```bash
npx react-native spm update
```

Run it:

- after every change of `requirements.txt`, `pylock.ios.toml` or the [settings](https://python-mobile.github.io/react-native/settings.md)
- after an update of this library
- after you have cloned the app, because Git doesn't have the generated files

If you forget it after a change of the packages, the settings or this library, the build stops and names the command. Changes of
your Python modules need only a new build.

## Go back to CocoaPods

```bash
npx react-native spm deinit
npx pod-install
```
