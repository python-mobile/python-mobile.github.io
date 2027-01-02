> For AI agents: the complete documentation index is available at https://python-mobile.github.io/llms.txt, the full documentation bundle is available at https://python-mobile.github.io/llms-full.txt.

# Run a server

A server in Python gives a web view or other code in your app an address to talk to. Start it in a thread, because a
call that never returns [blocks the ones after it](https://python-mobile.github.io/guide/calling-python.md#threads).

## When the phone is locked

If an iPhone is locked while your app is in the background, iOS closes the ports of its servers. The server doesn't
notice: its thread goes on, but every connection is refused, also after the app has come back. Another app in front does
no harm as long as the phone isn't locked.

So connect to your own port whenever the app comes back. If that fails, stop the server and start a new one with the
same address and handler:

```python title="python/server.py"
import socket
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from python_mobile.lifecycle import on_resume

server = None


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"Hello from Python")


def start(port=8000):
    if server is None:
        serve(("127.0.0.1", port), Handler)


def serve(address, handler):
    global server
    server = ThreadingHTTPServer(address, handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()


@on_resume
def restart_if_closed():
    if server is None:
        return
    try:
        socket.create_connection(server.server_address, timeout=2).close()
    except OSError:
        server.shutdown()
        server.server_close()
        serve(server.server_address, server.RequestHandlerClass)
```

`shutdown` ends the old thread, and `server_close` gives the port back. The new server has the same address, so the rest
of your app doesn't need to know about it. Connections that were open are gone. A request that your app sends in the
moment in which it comes back can be faster than the new server, so let it try again.

## Start it

**Swift**

```swift
try await Python.shared.call("server", "start")
```

**Kotlin**

```kotlin
Python.call("server", "start")
```

**TypeScript**

```ts
await Python.call('server', 'start');
```

On Android, the app needs the [internet permission](https://python-mobile.github.io/guide/android.md#internet-access), also for its own address.

:::warning Other apps can connect too
`127.0.0.1` keeps other devices out, but not the other apps on the phone. If your server gives out anything private, let
it ask for a secret that only your app knows.
:::

## Test it

1. Open the app from the home screen. Don't start it from Xcode: while its debugger is attached, iOS keeps the app
   running.
2. Lock the phone for a minute.
3. Unlock it and open the app again. The server must answer.

## Other work for these moments

`on_resume` has a counterpart, `on_pause`, for example to save something before the app stops. The
[Python reference](https://python-mobile.github.io/reference/python.md) describes both.
