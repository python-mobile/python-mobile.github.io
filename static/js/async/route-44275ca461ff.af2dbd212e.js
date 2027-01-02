"use strict";(self.rspackChunkpython_mobile_website=self.rspackChunkpython_mobile_website||[]).push([["z"],{rh(e,d,r){r.N(d);var a=r.r("X"),s=r.r("l");function i(e){let d={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",ul:"ul",...s.R(),...e.components};return a.jsxs(a.Fragment,{children:[a.jsxs(d.h1,{id:"changelog",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#changelog",children:"#"}),"Changelog"]}),`
`,a.jsxs(d.p,{children:["The format follows ",a.jsx(d.a,{href:"https://keepachangelog.com/en/1.1.0/",rel:"noopener noreferrer",target:"_blank",children:"Keep a Changelog"}),`. A new CPython patch release raises the
minor version, a new CPython series (3.16) the major version.`]}),`
`,a.jsxs(d.h2,{id:"030---2027-01-02",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#030---2027-01-02",children:"#"}),"0.3.0 - 2027-01-02"]}),`
`,a.jsxs(d.h3,{id:"added",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#added",children:"#"}),"Added"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsxs(d.li,{children:["Python code learns when the app goes to the background and when it comes back, on iOS and Android: ",a.jsx(d.code,{children:"on_pause"}),` and
`,a.jsx(d.code,{children:"on_resume"})," in the new module ",a.jsx(d.code,{children:"python_mobile.lifecycle"}),` call any function then. The functions run on a thread of their
own, so they don't block the interface. On an iPhone, a server needs this: iOS closes its port when the phone is
locked. See `,a.jsx(d.a,{href:"https://python-mobile.github.io/guide/server",rel:"noopener noreferrer",target:"_blank",children:"Run a server"}),"."]}),`
`]}),`
`,a.jsxs(d.h3,{id:"fixed",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fixed",children:"#"}),"Fixed"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsxs(d.li,{children:["With ",a.jsx(d.code,{children:"sources = false"})," or ",a.jsx(d.code,{children:"developerTools = false"}),` in a library module, as in React Native apps, Gradle built no AAR
of that module: "Direct local .aar file dependencies are not supported when building an AAR".
`,a.jsx(d.code,{children:"./gradlew assembleRelease"})," for a whole project failed because of it. Building only the app worked."]}),`
`]}),`
`,a.jsxs(d.h2,{id:"020---2027-01-01",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#020---2027-01-01",children:"#"}),"0.2.0 - 2027-01-01"]}),`
`,a.jsxs(d.h3,{id:"added-1",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#added-1",children:"#"}),"Added"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsxs(d.li,{children:[`Three settings make an app smaller. Without them, everything stays in as before. With Scrapy, an app takes about 40 %
less on a phone.`,`
`,a.jsxs(d.ul,{children:[`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"exclude"})," leaves out files and folders of the packages by patterns such as ",a.jsx(d.code,{children:"**/tests"}),`, their compiled modules
included. A pattern that matches nothing gives a warning.`]}),`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"sources = false"})," leaves out the ",a.jsx(d.code,{children:".py"})," files and keeps the compiled ones, which are all that Python needs."]}),`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"developerTools = false"})," leaves out the parts of Python's library for developers, such as ",a.jsx(d.code,{children:"pdb"})," and ",a.jsx(d.code,{children:"unittest"}),"."]}),`
`]}),`
`]}),`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"python-mobile sync"})," has the options ",a.jsx(d.code,{children:"--exclude"})," and ",a.jsx(d.code,{children:"--no-sources"})," for the packages of an iOS app."]}),`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"python-mobile slim-python"})," leaves the sources and the developer tools out of ",a.jsx(d.code,{children:"Python.xcframework"}),` and out of the
Android library.`]}),`
`]}),`
`,a.jsxs(d.h3,{id:"changed",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#changed",children:"#"}),"Changed"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsx(d.li,{children:`The first start after an install or update is about twice as fast on Android. With Scrapy it took 0.25 seconds
instead of 0.5 on a Galaxy S24, because several threads unpack the packages at the same time.`}),`
`]}),`
`,a.jsxs(d.h3,{id:"fixed-1",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fixed-1",children:"#"}),"Fixed"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsxs(d.li,{children:["On Android, an app could fail with ",a.jsx(d.code,{children:"ModuleNotFoundError"}),` at every start, until it was updated or its data was
deleted. It happened when Android stopped the app while it deleted the files of an older version, and a later update
came with exactly these files again. Now a folder gets another name before it's deleted, every start removes what an
interrupted one left behind, and only folders that were finished are used.`]}),`
`]}),`
`,a.jsxs(d.h2,{id:"011---2027-01-01",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#011---2027-01-01",children:"#"}),"0.1.1 - 2027-01-01"]}),`
`,a.jsxs(d.h3,{id:"added-2",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#added-2",children:"#"}),"Added"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsx(d.li,{children:`The release on GitHub also has the Android library and its Gradle plugin, for React Native apps that can't get them
from Maven Central.`}),`
`,a.jsxs(d.li,{children:["The Gradle plugin has settings for the lock file (",a.jsx(d.code,{children:"lockFile"}),"), the processor types (",a.jsx(d.code,{children:"abis"}),`) and folders with Python
modules outside of `,a.jsx(d.code,{children:"src/main/assets/python"})," (",a.jsx(d.code,{children:"modules"}),"). With ",a.jsx(d.code,{children:"allowLibrary"}),", an Android library can use it."]}),`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"python-mobile sync"})," has the options ",a.jsx(d.code,{children:"--output"})," and ",a.jsx(d.code,{children:"--lock-file"}),", to keep ",a.jsx(d.code,{children:"PythonPackages"}),` and the exact versions in
other folders.`]}),`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"release.json"})," on the page of each release describes it for programs: its versions, addresses and hashes."]}),`
`]}),`
`,a.jsxs(d.h3,{id:"fixed-2",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fixed-2",children:"#"}),"Fixed"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsx(d.li,{children:`The Gradle plugin works with JDK 17, which Android and React Native apps build with. Its file on Maven Central said
it needed Java 21, so Gradle on JDK 17 refused it.`}),`
`]}),`
`,a.jsxs(d.h2,{id:"010---2026-12-30",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#010---2026-12-30",children:"#"}),"0.1.0 - 2026-12-30"]}),`
`,a.jsxs(d.h3,{id:"added-3",children:[a.jsx(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#added-3",children:"#"}),"Added"]}),`
`,a.jsxs(d.ul,{children:[`
`,a.jsx(d.li,{children:"iOS library with CPython 3.15.3, for Swift Package Manager and CocoaPods. Needs iOS 15 and no build scripts."}),`
`,a.jsxs(d.li,{children:["Swift API: ",a.jsx(d.code,{children:"Python.shared.start"}),", ",a.jsx(d.code,{children:"call"})," and ",a.jsx(d.code,{children:"run"}),"."]}),`
`,a.jsx(d.li,{children:"Android library with CPython 3.15.3. Needs Android 7 (API 24)."}),`
`,a.jsxs(d.li,{children:["Kotlin API: ",a.jsx(d.code,{children:"Python.start"}),", ",a.jsx(d.code,{children:"call"})," and ",a.jsx(d.code,{children:"run"}),"."]}),`
`,a.jsxs(d.li,{children:[a.jsx(d.code,{children:"python-mobile sync"}),", which adds the packages of a ",a.jsx(d.code,{children:"requirements.txt"}),` to an iOS app, for SPM and CocoaPods.
It does nothing if the packages are up to date, so a line in a Podfile can run it at every `,a.jsx(d.code,{children:"pod install"}),"."]}),`
`,a.jsxs(d.li,{children:["Gradle plugin that adds the packages of a ",a.jsx(d.code,{children:"requirements.txt"})," to an Android app during its build."]}),`
`,a.jsx(d.li,{children:`Our own iOS and Android builds of bcrypt, brotli, cffi, cryptography, frostwork, greenlet, lxml, msgpack, orjson,
pycares, pydantic-core, PyNaCl, PyYAML, regex and zope.interface, of Pillow for Android, and of rpds-py for iOS.`}),`
`]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...s.R(),...e.components};return d?(s.R(),a.jsx(d,{...e,children:a.jsx(i,{...e})})):i(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["..%2Fnode_modules%2F.rspress%2Fruntime%2Ftemp-0.mdx"]={toc:[{id:"030---2027-01-02",text:"0.3.0 - 2027-01-02",depth:2},{id:"added",text:"Added",depth:3},{id:"fixed",text:"Fixed",depth:3},{id:"020---2027-01-01",text:"0.2.0 - 2027-01-01",depth:2},{id:"added-1",text:"Added",depth:3},{id:"changed",text:"Changed",depth:3},{id:"fixed-1",text:"Fixed",depth:3},{id:"011---2027-01-01",text:"0.1.1 - 2027-01-01",depth:2},{id:"added-2",text:"Added",depth:3},{id:"fixed-2",text:"Fixed",depth:3},{id:"010---2026-12-30",text:"0.1.0 - 2026-12-30",depth:2},{id:"added-3",text:"Added",depth:3}],title:"Changelog",headingTitle:"Changelog",frontmatter:{sidebar:!1}},r.d(d,{},{default:n})}}]);