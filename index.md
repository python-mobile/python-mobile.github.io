> For AI agents: the complete documentation index is available at https://python-mobile.github.io/llms.txt, the full documentation bundle is available at https://python-mobile.github.io/llms-full.txt.

# Real Python inside your mobile app

> python-mobile adds CPython 3.15 to iOS, Android and React Native apps as an ordinary dependency, with packages from PyPI.

[Get started](/guide/introduction) | [React Native](/react-native/)

## Features

- [cpu **The complete Python**](/guide/introduction): CPython 3.15 with its whole standard library, from ssl and sqlite3 to ctypes and asyncio. It runs on the phone, also without internet.
- [box **Packages from PyPI**](/guide/packages): List them in a requirements.txt. Large ones with compiled code work too, such as Scrapy, lxml and cryptography.
- [download **No build phase to add**](/guide/ios): Install it with Swift Package Manager, CocoaPods, Gradle or npm. Downloads are ready to use, nothing is compiled on your computer.
- [code **Three languages**](/guide/calling-python): Call Python from Swift, Kotlin or TypeScript. Values convert both ways, and exceptions arrive with their traceback.
- [zap **Never in the way**](/guide/calling-python#threads): Python runs on a thread of its own. You wait for a result with await, and your interface keeps moving.
- [shield **Ready for phones**](/guide/limits): HTTPS certificates and time zones are included, and every release passes its tests on both platforms before it is published.
