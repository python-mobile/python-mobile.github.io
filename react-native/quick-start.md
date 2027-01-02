> For AI agents: the complete documentation index is available at https://python-mobile.github.io/llms.txt, the full documentation bundle is available at https://python-mobile.github.io/llms-full.txt.

# Quick start

## 1. Install it


```sh [npm]
npm install python-mobile-react-native
```

```sh [yarn]
yarn add python-mobile-react-native
```

```sh [pnpm]
pnpm add python-mobile-react-native
```

```sh [bun]
bun add python-mobile-react-native
```

```sh [deno]
deno add npm:python-mobile-react-native
```

```sh [vlt]
vlt install python-mobile-react-native
```


For iOS, also install the native part:

**CocoaPods**

```bash
npx pod-install
```

**Swift Package Manager**

```bash
npx react-native spm update
```

## 2. Write some Python

Create a folder `python` next to `package.json`:

```python title="python/greetings.py"
def greet(name, excited=False):
    return {"text": f"Hello {name}" + ("!" if excited else ""), "length": len(name)}
```

## 3. Call it

```tsx title="App.tsx"
import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { Python } from 'python-mobile-react-native';

type Greeting = { text: string; length: number };

export default function App() {
  const [text, setText] = useState('Starting Python…');

  useEffect(() => {
    Python.call<Greeting>('greetings', 'greet', ['Ada'], { excited: true })
      .then((greeting) => setText(greeting.text))
      .catch((error) => setText(String(error)));
  }, []);

  return <Text>{text}</Text>;
}
```

The first call starts Python by itself.

## 4. Build the app

Build it as usual:

```bash
npx react-native run-android
npx react-native run-ios
```

The first build downloads Python and everything else it needs, once per computer.

:::tip After a change
Build the app again after you change Python code. Reloading the JavaScript doesn't bring new Python code.
:::

## Next steps

- [Add packages from PyPI](https://python-mobile.github.io/react-native/packages.md)
- [Let TypeScript check your calls](https://python-mobile.github.io/react-native/calling-python.md#typed-modules)
