"use strict";(self.rspackChunkpython_mobile_website=self.rspackChunkpython_mobile_website||[]).push([["i"],{VS(e,s,a){a.N(s);var r=a.r("X"),t=a.r("l"),n=a.r("R");function i(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...t.R(),...e.components};return r.jsxs(r.Fragment,{children:[r.jsxs(s.h1,{id:"packages-from-pypi",children:[r.jsx(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#packages-from-pypi",children:"#"}),"Packages from PyPI"]}),`
`,r.jsxs(s.p,{children:["List them in ",r.jsx(s.code,{children:"python/requirements.txt"}),". What they need themselves is added for you."]}),`
`,r.jsx(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",title:"python/requirements.txt",lang:"text",children:r.jsxs(s.code,{children:[r.jsx(s.span,{className:"line",children:r.jsx(s.span,{children:"requests"})}),`
`,r.jsx(s.span,{className:"line",children:r.jsx(s.span,{children:"pyyaml==6.0.5"})})]})}),`
`,r.jsxs(s.ul,{children:[`
`,r.jsxs(s.li,{children:[r.jsx(s.strong,{children:"Android:"})," build the app."]}),`
`,r.jsxs(s.li,{children:[r.jsx(s.strong,{children:"iOS:"})," run ",r.jsx(s.code,{children:"npx pod-install"})," after every change of the file, or ",r.jsx(s.code,{children:"npx react-native spm update"}),` with the
`,r.jsx(s.a,{href:"/react-native/swift-package-manager.html",children:"Swift Package Manager"}),". This needs Xcode."]}),`
`]}),`
`,r.jsxs(s.h2,{id:"exact-versions",children:[r.jsx(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#exact-versions",children:"#"}),"Exact versions"]}),`
`,r.jsxs(s.p,{children:["The first build writes the exact versions to ",r.jsx(s.code,{children:"python/pylock.android.toml"})," and ",r.jsx(s.code,{children:"python/pylock.ios.toml"}),"."]}),`
`,r.jsx(n.P,{type:"tip",title:"Commit both files",children:r.jsx(s.p,{children:`
Then everybody builds the same app.`})}),`
`,r.jsx(s.p,{children:"To get newer versions, delete them."}),`
`,r.jsxs(s.h2,{id:"which-packages-work",children:[r.jsx(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-packages-work",children:"#"}),"Which packages work"]}),`
`,r.jsxs(s.p,{children:["All packages that are written only in Python, and many with compiled code, such as ",r.jsx(s.code,{children:"pydantic"}),", ",r.jsx(s.code,{children:"lxml"}),` and
`,r.jsx(s.code,{children:"cryptography"}),". See the list of ",r.jsx(s.a,{href:"/reference/compiled-packages.html",children:"compiled packages"}),`. A package that doesn't work stops the
build with a message that names it.`]}),`
`,r.jsxs(s.p,{children:[`Some packages, such as numpy, need a newer iOS than your app. The build says which. Then set
`,r.jsx(s.a,{href:"/react-native/settings.html#iosminimumversion",children:r.jsx(s.code,{children:"ios.minimumVersion"})}),"."]}),`
`,r.jsxs(s.p,{children:["For Scrapy, see ",r.jsx(s.a,{href:"/guide/scrapy.html",children:"Crawling with Scrapy"}),"."]}),`
`,r.jsxs(s.h2,{id:"leave-out-what-you-dont-need",children:[r.jsx(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#leave-out-what-you-dont-need",children:"#"}),"Leave out what you don't need"]}),`
`,r.jsxs(s.p,{children:[`Packages bring tests and other parts that an app never uses. The settings
`,r.jsxs(s.a,{href:"/react-native/settings.html#exclude",children:[r.jsx(s.code,{children:"exclude"}),", ",r.jsx(s.code,{children:"sources"})," and ",r.jsx(s.code,{children:"developerTools"})]}),` leave them out. With Scrapy, an app takes
about 40 % less on the phone.`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(t.R(),r.jsx(s,{...e,children:r.jsx(i,{...e})})):i(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["react-native%2Fpackages.md"]={toc:[{id:"exact-versions",text:"Exact versions",depth:2},{id:"which-packages-work",text:"Which packages work",depth:2},{id:"leave-out-what-you-dont-need",text:"Leave out what you don't need",depth:2}],title:"Packages from PyPI",headingTitle:"Packages from PyPI",frontmatter:{description:"Add packages from PyPI to a React Native app."}},a.d(s,{},{default:h})}}]);