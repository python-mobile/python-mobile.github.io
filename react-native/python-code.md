> For AI agents: the complete documentation index is available at https://python-mobile.github.io/llms.txt, the full documentation bundle is available at https://python-mobile.github.io/llms-full.txt.

# Your Python code

Put your modules into a folder `python` next to `package.json`. Both platforms use the same folder.

```text
my-app/
├── package.json
└── python/
    ├── greetings.py
    ├── shop/
    │   ├── __init__.py
    │   └── prices.json
    └── requirements.txt
```

Other files, such as `prices.json`, become part of the app too. Read them relative to the module:

```python title="python/shop/__init__.py"
import json
from pathlib import Path

PRICES = json.loads((Path(__file__).parent / "prices.json").read_text())
```

To use another folder, set [`projectDir`](https://python-mobile.github.io/react-native/settings.md#projectdir).

## After a change

Build the app again. Reloading the JavaScript doesn't bring new Python code.

## Names of folders

Don't let the name of a folder start with `_`. Android leaves out such folders, so the build stops and names it.

## Modules that arrive later

`modulePaths` adds folders that the app has created or downloaded. Python searches them before the modules that are part
of the app:

```ts
await Python.start({ modulePaths: [folder] });
```

Check first what the App Store and Google Play allow for downloaded code.
