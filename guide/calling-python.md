> For AI agents: the complete documentation index is available at https://python-mobile.github.io/llms.txt, the full documentation bundle is available at https://python-mobile.github.io/llms-full.txt.

# Calling Python

`call` imports a module, calls one of its functions and returns the result. Arguments follow the function's name, and
`keywords` passes arguments by name.

**Swift**

```swift
let result = try await Python.shared.call("greetings", "greet", "Ada", keywords: ["excited": true])
```

**Kotlin**

```kotlin
val result = Python.call("greetings", "greet", "Ada", keywords = mapOf("excited" to true))
```

Any module works, not only your own: `call("platform", "python_version")` asks the standard library.

## Values

These values convert both ways:

| Python | Swift | Kotlin |
| - | - | - |
| `None` | `nil` | `null` |
| `bool` | `Bool` | `Boolean` |
| `int` | `Int` | `Long`, and the smaller ones as arguments |
| `float` | `Double` | `Double`, and `Float` as an argument |
| `str` | `String` | `String` |
| `bytes` | `Data` | `ByteArray` |
| `list` | `Array` | `List` or an array |
| `dict` with text keys | `Dictionary` | `Map` |

Tuples and sets arrive as lists. A file (`URL` in Swift, `File` in Kotlin) goes to Python as its path.

The result is a `PythonValue`. Ask it for the type you expect, and you get `nil` or `null` if it is something else:

**Swift**

```swift
result["text"]?.stringValue           // String?
result["length"]?.intValue            // Int?
result["items"]?[0]?.doubleValue      // Double?, also if Python returned an int
```

**Kotlin**

```kotlin
result["text"]?.stringValue           // String?
result["length"]?.intValue            // Long?
result["items"]?.get(0)?.doubleValue  // Double?, also if Python returned an int
```

Convert anything else in Python first: a dataclass with `dataclasses.asdict`, a date with `isoformat()`.

## Errors

A Python exception becomes an error in your language, with its type, its message and the traceback that Python would
print.

**Swift**

```swift
do {
  try await Python.shared.call("shop", "buy", "book")
} catch PythonError.exception(let type, let message, let traceback) {
  print(type, message)  // ValueError, sold out
  print(traceback)
}
```

**Kotlin**

```kotlin
try {
    Python.call("shop", "buy", "book")
} catch (error: PythonException.Raised) {
    println("${error.type}: ${error.description}") // ValueError: sold out
    println(error.traceback)
}
```

The other errors say that Python hasn't been started, that it couldn't start, or that a result has no counterpart in
your language. See the [Swift](https://python-mobile.github.io/reference/swift.md#pythonerror) and [Kotlin](https://python-mobile.github.io/reference/kotlin.md#pythonexception) reference.

## Threads

Calls run one after another on one background thread, which Python sees as its main thread. They never block your
interface.

:::warning Endless tasks
A call that never returns blocks the ones after it. Start a server or another endless task in a thread from Python:

```python
import threading


def start_server():
    threading.Thread(target=serve_forever, daemon=True).start()
```

On an iPhone, [a server needs a little more](https://python-mobile.github.io/guide/server.md).
:::

## Async functions

`call` returns what the function returns, and an `async def` function returns a coroutine, which has no Swift or Kotlin
type. Run it in Python:

```python
import asyncio


async def load(url): ...


def load_now(url):
    return asyncio.run(load(url))
```

In React Native, `Python.call` runs coroutines by itself.

## Output

`print` goes to the system log: Logcat on Android, and Xcode's console or the Console app for iOS. On iOS, this sends
it to the app's standard output:

```swift
try await Python.shared.start(PythonConfiguration(output: .standardOutput))
```
