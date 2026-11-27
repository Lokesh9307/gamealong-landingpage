(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/website/src/components/art/BrandLogo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BrandLogo",
    ()=>BrandLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function BrandLogo(param) {
    let { size = 34, showWordmark = true, className } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: className,
        style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.625rem'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/assets/gamealong-logo.png",
                alt: "",
                width: size,
                height: size,
                "aria-hidden": "true",
                style: {
                    width: size,
                    height: size,
                    objectFit: 'contain',
                    borderRadius: Math.round(size * 0.22)
                }
            }, void 0, false, {
                fileName: "[project]/website/src/components/art/BrandLogo.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            showWordmark ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: Math.round(size * 0.68),
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    color: 'var(--ga-cream)'
                },
                children: [
                    "Game",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            color: 'var(--ga-coral)'
                        },
                        children: "Along"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/art/BrandLogo.tsx",
                        lineNumber: 43,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/website/src/components/art/BrandLogo.tsx",
                lineNumber: 33,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/website/src/components/art/BrandLogo.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = BrandLogo;
var _c;
__turbopack_context__.k.register(_c, "BrandLogo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/data/games.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GAME_UNIVERSE",
    ()=>GAME_UNIVERSE,
    "HOW_IT_WORKS_STEPS",
    ()=>HOW_IT_WORKS_STEPS,
    "MANIFESTO_BEATS",
    ()=>MANIFESTO_BEATS,
    "PLAY_MODES",
    ()=>PLAY_MODES,
    "SITE_LINKS",
    ()=>SITE_LINKS
]);
const SITE_LINKS = {
    webAppUrl: 'https://gamealong.pages.dev',
    androidApkUrl: '/downloads/GameAlong.apk',
    githubRepo: 'https://github.com/Lokesh9307/GameAlong'
};
const GAME_UNIVERSE = [
    {
        id: 'word-imposter',
        name: 'Word Imposter',
        shortTag: 'SOCIAL DEDUCTION',
        summary: 'Everyone gets the word except one bluffer—who only gets a hint.',
        playerCount: '4–10 players',
        modes: [
            'Pass & Play',
            'Online',
            'Nearby (Android)'
        ],
        accent: 'violet',
        demoAnchor: '#demo-imposter',
        highlightBadge: 'Bluff & vote'
    },
    {
        id: 'housie',
        name: 'Housie 90',
        shortTag: 'LIVE NUMBER BOARD',
        summary: 'Private rooms up to 20 friends. Mark 3×9 tickets and claim first.',
        playerCount: '2–20 players',
        modes: [
            'Online',
            'Nearby (Android)'
        ],
        accent: 'lime',
        demoAnchor: '#demo-housie',
        highlightBadge: '1–90 draw'
    },
    {
        id: 'heads-up',
        name: 'Guess Ahead',
        shortTag: 'FOREHEAD PARTY',
        summary: 'Phone on your forehead. Tilt down to score, tilt up to pass.',
        playerCount: '2–12 players',
        modes: [
            'Pass & Play',
            '60s timer'
        ],
        accent: 'coral',
        demoAnchor: '#demo-heads-up',
        highlightBadge: 'Tilt to score'
    }
];
const MANIFESTO_BEATS = [
    {
        id: 'plans',
        eyebrow: '01 · SPONTANEOUS',
        headline: 'Plans can wait.',
        detail: 'Trains, airport queues, or living rooms—turn dead time into game time.'
    },
    {
        id: 'group-chat',
        eyebrow: '02 · REAL ROOMS',
        headline: "The group chat can't compete.",
        detail: 'Real bluffs, loud accusations, and last-second claims happen together.'
    },
    {
        id: 'moment',
        eyebrow: '03 · ZERO FRICTION',
        headline: 'Make the moment a game.',
        detail: 'Drop a 6-letter code or pass one phone—play instantly with no accounts.'
    }
];
const PLAY_MODES = [
    {
        id: 'pass-and-play',
        title: 'Pass & Play',
        badge: '1 PHONE · OFFLINE',
        subtitle: 'Zero Wi‑Fi needed.',
        description: 'Pass one phone around the circle or hold it up for Guess Ahead.',
        supportedGames: 'Word Imposter · Guess Ahead',
        accent: 'coral'
    },
    {
        id: 'online',
        title: 'Play Online',
        badge: 'ROOM CODE · CROSS-PLAY',
        subtitle: 'iOS, Android & Web together.',
        description: 'Join a private 6-letter room from any phone with real-time sync.',
        supportedGames: 'Word Imposter · Housie 90',
        accent: 'lime'
    },
    {
        id: 'nearby',
        title: 'Play Nearby',
        badge: 'ANDROID P2P · NO DATA',
        subtitle: 'Bluetooth + Wi‑Fi Direct.',
        description: 'Pair nearby Android phones offline—no router or mobile signal needed.',
        supportedGames: 'Word Imposter · Housie 90 (Android)',
        accent: 'violet'
    }
];
const HOW_IT_WORKS_STEPS = [
    {
        number: '01',
        title: 'Pick a game.',
        copy: 'Choose Word Imposter, Housie 90, or Guess Ahead.',
        detail: 'Each built for short travel-friendly rounds or full party nights.'
    },
    {
        number: '02',
        title: 'Get your friends together.',
        copy: 'Share one phone, drop a 6-letter code, or pair nearby on Android.',
        detail: 'Guest play works instantly—no sign-ups, passwords, or friend requests.'
    },
    {
        number: '03',
        title: 'Let the chaos begin.',
        copy: 'Bluff, call numbers, or act out clues before the clock runs down.',
        detail: 'Track winners, swap decks, and jump straight into a rematch.'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/layout/Navigation.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "brandLink": "Navigation-module__2m96Xa__brandLink",
  "cta": "Navigation-module__2m96Xa__cta",
  "header": "Navigation-module__2m96Xa__header",
  "link": "Navigation-module__2m96Xa__link",
  "links": "Navigation-module__2m96Xa__links",
  "nav": "Navigation-module__2m96Xa__nav",
});
}),
"[project]/website/src/components/layout/Navigation.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navigation",
    ()=>Navigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$art$2f$BrandLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/components/art/BrandLogo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/data/games.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/layout/Navigation.module.css [app-client] (css module)");
'use client';
;
;
;
;
;
;
function Navigation() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nav),
            "aria-label": "Primary navigation",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].brandLink,
                    "aria-label": "GameAlong home",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$art$2f$BrandLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandLogo"], {
                        size: 32,
                        showWordmark: true
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/layout/Navigation.tsx",
                        lineNumber: 14,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/website/src/components/layout/Navigation.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].links,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/#games",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].link,
                            children: "Games"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/layout/Navigation.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/#modes",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].link,
                            children: "Ways to play"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/layout/Navigation.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/#how-it-works",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].link,
                            children: "How it works"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/layout/Navigation.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/download",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].link,
                            children: "Downloads"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/layout/Navigation.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/layout/Navigation.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITE_LINKS"].webAppUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$layout$2f$Navigation$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cta,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Play Web"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/layout/Navigation.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                            size: 15,
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/layout/Navigation.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/layout/Navigation.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/layout/Navigation.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/layout/Navigation.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = Navigation;
var _c;
__turbopack_context__.k.register(_c, "Navigation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureGsapRegistered",
    ()=>ensureGsapRegistered
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
'use client';
;
;
let registered = false;
function ensureGsapRegistered() {
    if ("object" !== 'undefined' && !registered) {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].config({
            ignoreMobileResize: true
        });
        registered = true;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"];
}
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/SmoothScrollProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SmoothScrollProvider",
    ()=>SmoothScrollProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function SmoothScrollProvider(param) {
    let { children } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SmoothScrollProvider.useEffect": ()=>{
            var _window_matchMedia, _window;
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            if ((_window_matchMedia = (_window = window).matchMedia) === null || _window_matchMedia === void 0 ? void 0 : _window_matchMedia.call(_window, '(prefers-reduced-motion: reduce)').matches) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                duration: 1.05,
                easing: {
                    "SmoothScrollProvider.useEffect": (t)=>Math.min(1, 1.001 - Math.pow(2, -10 * t))
                }["SmoothScrollProvider.useEffect"],
                smoothWheel: true,
                touchMultiplier: 1.4
            });
            const onScroll = {
                "SmoothScrollProvider.useEffect.onScroll": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].update()
            }["SmoothScrollProvider.useEffect.onScroll"];
            lenis.on('scroll', onScroll);
            const tick = {
                "SmoothScrollProvider.useEffect.tick": (time)=>{
                    lenis.raf(time * 1000);
                }
            }["SmoothScrollProvider.useEffect.tick"];
            gsap.ticker.add(tick);
            gsap.ticker.lagSmoothing(0);
            // Handle #anchor links via Lenis so navigation stays synced with ScrollTrigger
            const onDocumentClick = {
                "SmoothScrollProvider.useEffect.onDocumentClick": (e)=>{
                    var _this;
                    const target = (_this = e.target) === null || _this === void 0 ? void 0 : _this.closest('a[href^="#"]');
                    if (!target) return;
                    const href = target.getAttribute('href');
                    if (!href || href === '#') return;
                    const dest = document.querySelector(href);
                    if (!dest) return;
                    e.preventDefault();
                    lenis.scrollTo(dest, {
                        offset: -24
                    });
                }
            }["SmoothScrollProvider.useEffect.onDocumentClick"];
            document.addEventListener('click', onDocumentClick);
            return ({
                "SmoothScrollProvider.useEffect": ()=>{
                    document.removeEventListener('click', onDocumentClick);
                    gsap.ticker.remove(tick);
                    lenis.off('scroll', onScroll);
                    lenis.destroy();
                }
            })["SmoothScrollProvider.useEffect"];
        }
    }["SmoothScrollProvider.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false);
}
_s(SmoothScrollProvider, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = SmoothScrollProvider;
var _c;
__turbopack_context__.k.register(_c, "SmoothScrollProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/profiles.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOTION_QUERIES",
    ()=>MOTION_QUERIES,
    "getMotionProfile",
    ()=>getMotionProfile,
    "parallaxScaleForProfile",
    ()=>parallaxScaleForProfile
]);
const MOTION_QUERIES = {
    desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
    tablet: '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
    mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
    reduced: '(prefers-reduced-motion: reduce)'
};
function getMotionProfile(viewportWidth, reducedMotion) {
    if (reducedMotion) return 'static';
    if (viewportWidth >= 1024) return 'full';
    if (viewportWidth >= 768) return 'reduced-depth';
    return 'minimal';
}
function parallaxScaleForProfile(profile) {
    switch(profile){
        case 'full':
            return 1;
        case 'reduced-depth':
            return 0.5;
        case 'minimal':
            return 0.2;
        case 'static':
            return 0;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/useReducedMotion.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useReducedMotion",
    ()=>useReducedMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useReducedMotion() {
    _s();
    const [reduced, setReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useReducedMotion.useEffect": ()=>{
            if ("object" === 'undefined' || !window.matchMedia) return;
            const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
            setReduced(mq.matches);
            const onChange = {
                "useReducedMotion.useEffect.onChange": (e)=>setReduced(e.matches)
            }["useReducedMotion.useEffect.onChange"];
            mq.addEventListener('change', onChange);
            return ({
                "useReducedMotion.useEffect": ()=>mq.removeEventListener('change', onChange)
            })["useReducedMotion.useEffect"];
        }
    }["useReducedMotion.useEffect"], []);
    return reduced;
}
_s(useReducedMotion, "PAG4zvF6+IsK2eHB7xTPE8NJ12w=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/useSceneProgress.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSceneProgress",
    ()=>useSceneProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function useSceneProgress(ref, param) {
    let { start = 'top bottom', end = 'bottom top', scrub = true, onProgress, onEnter, onLeave, onEnterBack, onLeaveBack } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSceneProgress.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                motion: '(prefers-reduced-motion: no-preference)',
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "useSceneProgress.useEffect": (context)=>{
                    var _context_conditions;
                    if ((_context_conditions = context.conditions) === null || _context_conditions === void 0 ? void 0 : _context_conditions.reduced) return;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                        trigger: el,
                        start,
                        end,
                        scrub,
                        onUpdate: {
                            "useSceneProgress.useEffect": (self)=>onProgress === null || onProgress === void 0 ? void 0 : onProgress(self.progress)
                        }["useSceneProgress.useEffect"],
                        onEnter: {
                            "useSceneProgress.useEffect": ()=>onEnter === null || onEnter === void 0 ? void 0 : onEnter()
                        }["useSceneProgress.useEffect"],
                        onLeave: {
                            "useSceneProgress.useEffect": ()=>onLeave === null || onLeave === void 0 ? void 0 : onLeave()
                        }["useSceneProgress.useEffect"],
                        onEnterBack: {
                            "useSceneProgress.useEffect": ()=>onEnterBack === null || onEnterBack === void 0 ? void 0 : onEnterBack()
                        }["useSceneProgress.useEffect"],
                        onLeaveBack: {
                            "useSceneProgress.useEffect": ()=>onLeaveBack === null || onLeaveBack === void 0 ? void 0 : onLeaveBack()
                        }["useSceneProgress.useEffect"]
                    });
                }
            }["useSceneProgress.useEffect"]);
            return ({
                "useSceneProgress.useEffect": ()=>mm.revert()
            })["useSceneProgress.useEffect"];
        }
    }["useSceneProgress.useEffect"], [
        ref,
        start,
        end,
        scrub,
        onProgress,
        onEnter,
        onLeave,
        onEnterBack,
        onLeaveBack
    ]);
}
_s(useSceneProgress, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/useParallaxLayer.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useParallaxLayer",
    ()=>useParallaxLayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const DEPTH_DEFAULT_PX = {
    background: -32,
    midground: -58,
    foreground: -90,
    content: -14
};
function useParallaxLayer(ref) {
    let { depth = 'midground', yDistance, rotateDeg = 0, triggerRef } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useParallaxLayer.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            var _triggerRef_current;
            const trigger = (_triggerRef_current = triggerRef === null || triggerRef === void 0 ? void 0 : triggerRef.current) !== null && _triggerRef_current !== void 0 ? _triggerRef_current : el;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const baseY = yDistance !== null && yDistance !== void 0 ? yDistance : DEPTH_DEFAULT_PX[depth];
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "useParallaxLayer.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    const factor = cond.desktop ? 1 : cond.tablet ? 0.5 : 0.18;
                    const y = baseY * factor;
                    const rotation = rotateDeg * factor;
                    gsap.fromTo(el, {
                        y: -y * 0.5,
                        rotation: -rotation * 0.5
                    }, {
                        y: y * 0.5,
                        rotation: rotation * 0.5,
                        ease: 'none',
                        force3D: true,
                        scrollTrigger: {
                            trigger,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                }
            }["useParallaxLayer.useEffect"]);
            return ({
                "useParallaxLayer.useEffect": ()=>mm.revert()
            })["useParallaxLayer.useEffect"];
        }
    }["useParallaxLayer.useEffect"], [
        ref,
        triggerRef,
        depth,
        yDistance,
        rotateDeg
    ]);
}
_s(useParallaxLayer, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/useReveal.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useReveal",
    ()=>useReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function useReveal(ref) {
    let { y = 28, duration = 0.65, delay = 0, once = true, start = 'top 86%' } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useReveal.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                motion: '(prefers-reduced-motion: no-preference)',
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "useReveal.useEffect": (context)=>{
                    var _context_conditions;
                    if ((_context_conditions = context.conditions) === null || _context_conditions === void 0 ? void 0 : _context_conditions.reduced) return;
                    gsap.from(el, {
                        y,
                        opacity: 0,
                        duration,
                        delay,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity',
                        scrollTrigger: {
                            trigger: el,
                            start,
                            toggleActions: once ? 'play none none none' : 'play reverse play reverse'
                        }
                    });
                }
            }["useReveal.useEffect"]);
            return ({
                "useReveal.useEffect": ()=>mm.revert()
            })["useReveal.useEffect"];
        }
    }["useReveal.useEffect"], [
        ref,
        y,
        duration,
        delay,
        once,
        start
    ]);
}
_s(useReveal, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/usePinnedTimeline.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePinnedTimeline",
    ()=>usePinnedTimeline
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function usePinnedTimeline(containerRef, param) {
    let { desktopEnd = '+=180%', tabletEnd = '+=120%', scrub = 0.6, buildTimeline } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePinnedTimeline.useEffect": ()=>{
            const container = containerRef.current;
            if (!container) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "usePinnedTimeline.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced || cond.mobile) return;
                    const profile = cond.desktop ? 'full' : 'reduced-depth';
                    const fitsViewport = container.scrollHeight <= window.innerHeight + 24;
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: container,
                            start: fitsViewport ? 'top top' : 'top 80%',
                            end: fitsViewport ? cond.desktop ? desktopEnd : tabletEnd : 'bottom 60%',
                            pin: fitsViewport,
                            scrub,
                            anticipatePin: fitsViewport ? 1 : 0,
                            invalidateOnRefresh: true
                        }
                    });
                    buildTimeline(tl, {
                        profile
                    });
                }
            }["usePinnedTimeline.useEffect"]);
            return ({
                "usePinnedTimeline.useEffect": ()=>mm.revert()
            })["usePinnedTimeline.useEffect"];
        }
    }["usePinnedTimeline.useEffect"], [
        containerRef,
        desktopEnd,
        tabletEnd,
        scrub,
        buildTimeline
    ]);
}
_s(usePinnedTimeline, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/useHorizontalTrack.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useHorizontalTrack",
    ()=>useHorizontalTrack
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function useHorizontalTrack(sectionRef, trackRef) {
    let { onProgress, tailPadding = 64 } = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useHorizontalTrack.useEffect": ()=>{
            var _document_fonts;
            const section = sectionRef.current;
            const track = trackRef.current;
            if (!section || !track) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const getScrollAmount = {
                "useHorizontalTrack.useEffect.getScrollAmount": ()=>{
                    const distance = Math.max(0, track.scrollWidth - window.innerWidth + tailPadding);
                    return -distance;
                }
            }["useHorizontalTrack.useEffect.getScrollAmount"];
            const mm = gsap.matchMedia();
            mm.add({
                desktopAndTablet: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "useHorizontalTrack.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced || cond.mobile) return;
                    // Only pin horizontally when the track is actually wider than viewport
                    if (Math.abs(getScrollAmount()) < 24) return;
                    gsap.to(track, {
                        x: getScrollAmount,
                        ease: 'none',
                        force3D: true,
                        scrollTrigger: {
                            trigger: section,
                            start: 'top top',
                            end: {
                                "useHorizontalTrack.useEffect": ()=>"+=".concat(Math.max(360, Math.abs(getScrollAmount())))
                            }["useHorizontalTrack.useEffect"],
                            pin: true,
                            scrub: 0.7,
                            anticipatePin: 1,
                            invalidateOnRefresh: true,
                            onUpdate: {
                                "useHorizontalTrack.useEffect": (self)=>onProgress === null || onProgress === void 0 ? void 0 : onProgress(self.progress)
                            }["useHorizontalTrack.useEffect"]
                        }
                    });
                }
            }["useHorizontalTrack.useEffect"]);
            const onResizeOrFont = {
                "useHorizontalTrack.useEffect.onResizeOrFont": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh()
            }["useHorizontalTrack.useEffect.onResizeOrFont"];
            window.addEventListener('resize', onResizeOrFont);
            if (typeof document !== 'undefined' && ((_document_fonts = document.fonts) === null || _document_fonts === void 0 ? void 0 : _document_fonts.ready)) {
                void document.fonts.ready.then({
                    "useHorizontalTrack.useEffect": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh()
                }["useHorizontalTrack.useEffect"]);
            }
            return ({
                "useHorizontalTrack.useEffect": ()=>{
                    window.removeEventListener('resize', onResizeOrFont);
                    mm.revert();
                }
            })["useHorizontalTrack.useEffect"];
        }
    }["useHorizontalTrack.useEffect"], [
        sectionRef,
        trackRef,
        onProgress,
        tailPadding
    ]);
}
_s(useHorizontalTrack, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/useScrollTextBand.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useScrollTextBand",
    ()=>useScrollTextBand
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function useScrollTextBand(trackRef) {
    let { direction = 'left', distancePercent = 18, tiltDeg = 0, triggerRef } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useScrollTextBand.useEffect": ()=>{
            const track = trackRef.current;
            if (!track) return;
            var _triggerRef_current;
            const trigger = (_triggerRef_current = triggerRef === null || triggerRef === void 0 ? void 0 : triggerRef.current) !== null && _triggerRef_current !== void 0 ? _triggerRef_current : track;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "useScrollTextBand.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    const factor = cond.desktop ? 1 : cond.tablet ? 0.7 : 0.45;
                    const shift = distancePercent * factor;
                    const startX = direction === 'left' ? shift * 0.4 : -shift * 0.6;
                    const endX = direction === 'left' ? -shift * 0.6 : shift * 0.4;
                    gsap.fromTo(track, {
                        xPercent: startX,
                        rotate: tiltDeg
                    }, {
                        xPercent: endX,
                        rotate: tiltDeg,
                        ease: 'none',
                        force3D: true,
                        scrollTrigger: {
                            trigger,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                }
            }["useScrollTextBand.useEffect"]);
            return ({
                "useScrollTextBand.useEffect": ()=>mm.revert()
            })["useScrollTextBand.useEffect"];
        }
    }["useScrollTextBand.useEffect"], [
        trackRef,
        triggerRef,
        direction,
        distancePercent,
        tiltDeg
    ]);
}
_s(useScrollTextBand, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/useCardDepth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCardDepth",
    ()=>useCardDepth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function useCardDepth(cardRef) {
    let { maxTiltDeg = 6, enterRotateX = 8, enableHoverTilt = true } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCardDepth.useEffect": ()=>{
            const card = cardRef.current;
            if (!card) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            let cleanupPointer = null;
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "useCardDepth.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced || !cond.desktop) return;
                    gsap.fromTo(card, {
                        rotateX: enterRotateX,
                        y: 24
                    }, {
                        rotateX: 0,
                        y: 0,
                        ease: 'power2.out',
                        force3D: true,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                            end: 'top 45%',
                            scrub: 0.5
                        }
                    });
                    if (enableHoverTilt && window.matchMedia('(hover: hover)').matches) {
                        const rxTo = gsap.quickTo(card, 'rotateX', {
                            duration: 0.35,
                            ease: 'power3.out'
                        });
                        const ryTo = gsap.quickTo(card, 'rotateY', {
                            duration: 0.35,
                            ease: 'power3.out'
                        });
                        const onMove = {
                            "useCardDepth.useEffect.onMove": (e)=>{
                                const rect = card.getBoundingClientRect();
                                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                                rxTo(-ny * maxTiltDeg * 2);
                                ryTo(nx * maxTiltDeg * 2);
                            }
                        }["useCardDepth.useEffect.onMove"];
                        const onLeave = {
                            "useCardDepth.useEffect.onLeave": ()=>{
                                rxTo(0);
                                ryTo(0);
                            }
                        }["useCardDepth.useEffect.onLeave"];
                        card.addEventListener('pointermove', onMove);
                        card.addEventListener('pointerleave', onLeave);
                        cleanupPointer = ({
                            "useCardDepth.useEffect": ()=>{
                                card.removeEventListener('pointermove', onMove);
                                card.removeEventListener('pointerleave', onLeave);
                            }
                        })["useCardDepth.useEffect"];
                    }
                }
            }["useCardDepth.useEffect"]);
            return ({
                "useCardDepth.useEffect": ()=>{
                    cleanupPointer === null || cleanupPointer === void 0 ? void 0 : cleanupPointer();
                    mm.revert();
                }
            })["useCardDepth.useEffect"];
        }
    }["useCardDepth.useEffect"], [
        cardRef,
        maxTiltDeg,
        enterRotateX,
        enableHoverTilt
    ]);
}
_s(useCardDepth, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$SmoothScrollProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/SmoothScrollProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useReducedMotion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useReducedMotion.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useSceneProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useSceneProgress.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useParallaxLayer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useParallaxLayer.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useReveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useReveal.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$usePinnedTimeline$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/usePinnedTimeline.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useHorizontalTrack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useHorizontalTrack.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useScrollTextBand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useScrollTextBand.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useCardDepth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useCardDepth.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/data/releases.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"appName\":\"GameAlong\",\"packageId\":\"com.travelgames.app\",\"websiteUrl\":\"https://gamealong.pages.dev\",\"downloadPageUrl\":\"https://gamealong.pages.dev/download\",\"iosPwaUrl\":\"https://gamealong.pages.dev\",\"updatedAt\":\"2026-11-27T17:33:22Z\",\"latest\":{\"version\":\"0.1.0\",\"versionCode\":1,\"tag\":\"v0.1.0-b1\",\"platform\":\"android\",\"minAndroid\":\"Android 7.0+ (API 24)\",\"releasedAt\":\"2026-11-26T18:37:16Z\",\"sizeBytes\":71613595,\"sizeLabel\":\"68.3 MB\",\"sha256\":\"17b4e7cf6852f5fb48374cc1096c965775a3bcb564ba7b55add73eab4801340e\",\"apkUrl\":\"/downloads/GameAlong.apk\",\"githubReleaseUrl\":\"https://github.com/Lokesh9307/GameAlong/releases/download/v0.1.0-b1/GameAlong-v0.1.0-b1.apk\",\"notes\":\"Initial standalone release with Cloudflare Workers multiplayer, Guess Ahead, Play Nearby, and OTA updates.\"},\"versions\":[{\"version\":\"0.1.0\",\"versionCode\":1,\"tag\":\"v0.1.0-b1\",\"platform\":\"android\",\"minAndroid\":\"Android 7.0+ (API 24)\",\"releasedAt\":\"2026-11-26T18:37:16Z\",\"sizeBytes\":71613595,\"sizeLabel\":\"68.3 MB\",\"sha256\":\"17b4e7cf6852f5fb48374cc1096c965775a3bcb564ba7b55add73eab4801340e\",\"apkUrl\":\"/downloads/GameAlong.apk\",\"githubReleaseUrl\":\"https://github.com/Lokesh9307/GameAlong/releases/download/v0.1.0-b1/GameAlong-v0.1.0-b1.apk\",\"notes\":\"Initial standalone release with Cloudflare Workers multiplayer, Guess Ahead, Play Nearby, and OTA updates.\"}]}"));}),
"[project]/website/src/components/ui/IosInstallModal.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "actions": "IosInstallModal-module__nzOz6W__actions",
  "backdrop": "IosInstallModal-module__nzOz6W__backdrop",
  "brandRow": "IosInstallModal-module__nzOz6W__brandRow",
  "card": "IosInstallModal-module__nzOz6W__card",
  "closeBtn": "IosInstallModal-module__nzOz6W__closeBtn",
  "overlay": "IosInstallModal-module__nzOz6W__overlay",
  "stepBadge": "IosInstallModal-module__nzOz6W__stepBadge",
  "stepRow": "IosInstallModal-module__nzOz6W__stepRow",
  "stepText": "IosInstallModal-module__nzOz6W__stepText",
  "stepsBox": "IosInstallModal-module__nzOz6W__stepsBox",
  "subtitle": "IosInstallModal-module__nzOz6W__subtitle",
  "title": "IosInstallModal-module__nzOz6W__title",
  "topRow": "IosInstallModal-module__nzOz6W__topRow",
});
}),
"[project]/website/src/components/ui/IosInstallModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IosInstallModal",
    ()=>IosInstallModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PlusSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-plus.js [app-client] (ecmascript) <export default as PlusSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/share.js [app-client] (ecmascript) <export default as Share>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/data/games.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$art$2f$BrandLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/components/art/BrandLogo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/ui/IosInstallModal.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function IosInstallModal(param) {
    let { open, onClose } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IosInstallModal.useEffect": ()=>{
            if (!open) return;
            const onKeyDown = {
                "IosInstallModal.useEffect.onKeyDown": (e)=>{
                    if (e.key === 'Escape') onClose();
                }
            }["IosInstallModal.useEffect.onKeyDown"];
            window.addEventListener('keydown', onKeyDown);
            return ({
                "IosInstallModal.useEffect": ()=>window.removeEventListener('keydown', onKeyDown)
            })["IosInstallModal.useEffect"];
        }
    }["IosInstallModal.useEffect"], [
        open,
        onClose
    ]);
    if (!open) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].overlay,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "ios-install-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].backdrop,
                onClick: onClose,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].topRow,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].brandRow,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$art$2f$BrandLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandLogo"], {
                                        size: 36,
                                        showWordmark: false
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 38,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                id: "ios-install-title",
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title,
                                                children: "Install GameAlong on iOS"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                                lineNumber: 40,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subtitle,
                                                children: "Runs full-screen as an iPhone/iPad Web App — free, no App Store needed"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                                lineNumber: 43,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 39,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].closeBtn,
                                onClick: onClose,
                                "aria-label": "Close iOS install instructions",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                    lineNumber: 55,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepsBox,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ga-micro-label",
                                children: "HOW TO INSTALL ON IPHONE / IPAD"
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepRow,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepBadge,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                            lineNumber: 64,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepText,
                                        children: [
                                            "1. Open ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "gamealong.pages.dev"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                                lineNumber: 67,
                                                columnNumber: 23
                                            }, this),
                                            " in ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Safari"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                                lineNumber: 67,
                                                columnNumber: 63
                                            }, this),
                                            " (an automatic install popup will also appear there)."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepRow,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepBadge,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share$3e$__["Share"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                            lineNumber: 74,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 73,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepText,
                                        children: [
                                            "2. Tap the ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Share"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                                lineNumber: 77,
                                                columnNumber: 26
                                            }, this),
                                            " icon at the bottom of Safari."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 76,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepRow,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepBadge,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PlusSquare$3e$__["PlusSquare"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                            lineNumber: 83,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 82,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepText,
                                        children: [
                                            "3. Scroll down, tap ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Add to Home Screen"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                                lineNumber: 86,
                                                columnNumber: 35
                                            }, this),
                                            ", then tap ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Add"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                                lineNumber: 86,
                                                columnNumber: 81
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 85,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].actions,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SITE_LINKS"].webAppUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "ga-btn-primary",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Open & Install GameAlong iOS PWA"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        size: 18,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                        lineNumber: 100,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "ga-btn-secondary",
                                onClick: onClose,
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                                lineNumber: 102,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/website/src/components/ui/IosInstallModal.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(IosInstallModal, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = IosInstallModal;
var _c;
__turbopack_context__.k.register(_c, "IosInstallModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/HeroSection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "artCol": "HeroSection-module__TTnKAW__artCol",
  "cardStage": "HeroSection-module__TTnKAW__cardStage",
  "copyWrap": "HeroSection-module__TTnKAW__copyWrap",
  "coralCard": "HeroSection-module__TTnKAW__coralCard",
  "ctaRow": "HeroSection-module__TTnKAW__ctaRow",
  "depthCard": "HeroSection-module__TTnKAW__depthCard",
  "depthTag": "HeroSection-module__TTnKAW__depthTag",
  "depthWord": "HeroSection-module__TTnKAW__depthWord",
  "frontCard": "HeroSection-module__TTnKAW__frontCard",
  "frontCenter": "HeroSection-module__TTnKAW__frontCenter",
  "frontChip": "HeroSection-module__TTnKAW__frontChip",
  "frontDot": "HeroSection-module__TTnKAW__frontDot",
  "frontFooter": "HeroSection-module__TTnKAW__frontFooter",
  "frontLive": "HeroSection-module__TTnKAW__frontLive",
  "frontOrb": "HeroSection-module__TTnKAW__frontOrb",
  "frontSub": "HeroSection-module__TTnKAW__frontSub",
  "frontTitle": "HeroSection-module__TTnKAW__frontTitle",
  "frontTop": "HeroSection-module__TTnKAW__frontTop",
  "grid": "HeroSection-module__TTnKAW__grid",
  "headline": "HeroSection-module__TTnKAW__headline",
  "hero": "HeroSection-module__TTnKAW__hero",
  "heroMark": "HeroSection-module__TTnKAW__heroMark",
  "lead": "HeroSection-module__TTnKAW__lead",
  "leftCol": "HeroSection-module__TTnKAW__leftCol",
  "limePill": "HeroSection-module__TTnKAW__limePill",
  "lineInner": "HeroSection-module__TTnKAW__lineInner",
  "lineMask": "HeroSection-module__TTnKAW__lineMask",
  "miniCells": "HeroSection-module__TTnKAW__miniCells",
  "miniHit": "HeroSection-module__TTnKAW__miniHit",
  "miniTicket": "HeroSection-module__TTnKAW__miniTicket",
  "miniTicketLabel": "HeroSection-module__TTnKAW__miniTicketLabel",
  "orbitSvg": "HeroSection-module__TTnKAW__orbitSvg",
  "scrollCue": "HeroSection-module__TTnKAW__scrollCue",
  "violetCard": "HeroSection-module__TTnKAW__violetCard",
});
}),
"[project]/website/src/components/sections/HeroSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HeroSection",
    ()=>HeroSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$releases$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/website/src/data/releases.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/components/ui/IosInstallModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/HeroSection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function HeroSection() {
    _s();
    const [iosModalOpen, setIosModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const line1Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const line2Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pillRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const copyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ctaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrollCueRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const orbitRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardBackVioletRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardBackCoralRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardFrontRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ticketFloatRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroSection.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "HeroSection.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    const isDesktop = Boolean(cond.desktop);
                    const factor = isDesktop ? 1 : cond.tablet ? 0.6 : 0.35;
                    // 1. Time-based opening choreography (never waits for scroll)
                    const intro = gsap.timeline({
                        defaults: {
                            ease: 'power3.out'
                        }
                    });
                    intro.from([
                        line1Ref.current,
                        line2Ref.current
                    ], {
                        yPercent: 105,
                        duration: 0.65,
                        stagger: 0.09
                    }).from(pillRef.current, {
                        scaleX: 0.85,
                        opacity: 0,
                        duration: 0.45
                    }, '-=0.35').from([
                        copyRef.current,
                        ctaRef.current
                    ], {
                        y: 18,
                        opacity: 0,
                        duration: 0.5,
                        stagger: 0.08
                    }, '-=0.3').from([
                        cardBackVioletRef.current,
                        cardBackCoralRef.current,
                        cardFrontRef.current,
                        ticketFloatRef.current
                    ], {
                        y: 26 * factor,
                        scale: 0.94,
                        opacity: 0,
                        duration: 0.65,
                        stagger: 0.07
                    }, '-=0.55').from(scrollCueRef.current, {
                        opacity: 0,
                        y: -6,
                        duration: 0.4
                    }, '-=0.2');
                    // 2. Scroll-linked parallax across layered hero cards
                    const scrubTrigger = {
                        trigger: section,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true
                    };
                    gsap.to(orbitRef.current, {
                        y: 70 * factor,
                        rotate: 16 * factor,
                        ease: 'none',
                        scrollTrigger: scrubTrigger
                    });
                    gsap.to(cardBackVioletRef.current, {
                        y: -55 * factor,
                        x: 24 * factor,
                        rotate: 14,
                        ease: 'none',
                        scrollTrigger: scrubTrigger
                    });
                    gsap.to(cardBackCoralRef.current, {
                        y: -36 * factor,
                        x: -22 * factor,
                        rotate: -12,
                        ease: 'none',
                        scrollTrigger: scrubTrigger
                    });
                    gsap.to(cardFrontRef.current, {
                        y: -80 * factor,
                        rotate: 3,
                        ease: 'none',
                        scrollTrigger: scrubTrigger
                    });
                    gsap.to(ticketFloatRef.current, {
                        y: -110 * factor,
                        rotate: -8,
                        ease: 'none',
                        scrollTrigger: scrubTrigger
                    });
                }
            }["HeroSection.useEffect"]);
            return ({
                "HeroSection.useEffect": ()=>mm.revert()
            })["HeroSection.useEffect"];
        }
    }["HeroSection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hero,
        "aria-label": "GameAlong hero",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ref: orbitRef,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].orbitSvg,
                viewBox: "0 0 900 900",
                fill: "none",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "450",
                        cy: "450",
                        r: "340",
                        stroke: "rgba(223, 255, 71, 0.18)",
                        strokeWidth: "1.5",
                        strokeDasharray: "8 10"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "450",
                        cy: "450",
                        r: "250",
                        stroke: "rgba(118, 84, 232, 0.28)",
                        strokeWidth: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "755",
                        cy: "300",
                        r: "8",
                        fill: "#DFFF47"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "195",
                        cy: "630",
                        r: "6",
                        fill: "#FF704B"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].grid),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].leftCol,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "ga-display ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].headline),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lineMask,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            ref: line1Ref,
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lineInner,
                                            children: "PLAY."
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 153,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                        lineNumber: 152,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lineMask,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            ref: line2Ref,
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lineInner,
                                            children: "ANYWHERE."
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 158,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: pillRef,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].limePill,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        size: 14,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                        lineNumber: 165,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "OFFLINE PASS & PLAY · ONLINE ROOMS · NEARBY ANDROID"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                        lineNumber: 166,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: copyRef,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].copyWrap,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lead,
                                    children: "Social party games built for friends—not solo grinding. Bluff in Word Imposter, race a live Housie 90 board, or hold Guess Ahead up to your forehead in seconds."
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                    lineNumber: 170,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: ctaRef,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ctaRow,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$releases$2e$json__$28$json$29$__["default"].latest.apkUrl,
                                        download: "GameAlong-v".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$releases$2e$json__$28$json$29$__["default"].latest.version, ".apk"),
                                        className: "ga-btn-primary",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                size: 18,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                lineNumber: 182,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Download for Android"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                lineNumber: 183,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                        lineNumber: 177,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setIosModalOpen(true),
                                        className: "ga-btn-secondary",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                                                size: 18,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                lineNumber: 190,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Download for iOS"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                lineNumber: 191,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                        lineNumber: 185,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].artCol,
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardStage,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: cardBackVioletRef,
                                    className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].depthCard, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].violetCard),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].depthTag,
                                            children: "IMPOSTER · 4–10"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 200,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].depthWord,
                                            children: "BLUFF"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 201,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                    lineNumber: 199,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: cardBackCoralRef,
                                    className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].depthCard, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].coralCard),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].depthTag,
                                            children: "GUESS AHEAD · 60S"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 205,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].depthWord,
                                            children: "TILT!"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 206,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                    lineNumber: 204,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: cardFrontRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontCard,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontTop,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontChip,
                                                    children: "PASS & PLAY · ONLINE"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 211,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontDot
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 212,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 210,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontCenter,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontOrb
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 216,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontTitle,
                                                    children: "ONE GROUP."
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontSub,
                                                    children: "Three chaos-ready party games in your pocket."
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 218,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 215,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontFooter,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "ROOM #GA84"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 222,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontLive,
                                                    children: "LIVE SYNC"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 221,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: ticketFloatRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].miniTicket,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].miniTicketLabel,
                                            children: "HOUSIE 90"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 228,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].miniCells,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].miniHit,
                                                    children: "14"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 230,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "27"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 231,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].miniHit,
                                                    children: "53"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 232,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "79"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                                    lineNumber: 233,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                            lineNumber: 229,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                ref: scrollCueRef,
                href: "#manifesto",
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HeroSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].scrollCue,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ga-micro-label",
                        children: "Scroll the story"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                        size: 16,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                        lineNumber: 242,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IosInstallModal"], {
                open: iosModalOpen,
                onClose: ()=>setIosModalOpen(false)
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/HeroSection.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/website/src/components/sections/HeroSection.tsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
_s(HeroSection, "Kyahbp6lSlSj1MR5I4ISoAmhrUQ=");
_c = HeroSection;
var _c;
__turbopack_context__.k.register(_c, "HeroSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/ManifestoSection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "beatCard": "ManifestoSection-module__P_SN5a__beatCard",
  "beatDetail": "ManifestoSection-module__P_SN5a__beatDetail",
  "beatHeadline": "ManifestoSection-module__P_SN5a__beatHeadline",
  "beatsList": "ManifestoSection-module__P_SN5a__beatsList",
  "floatCard": "ManifestoSection-module__P_SN5a__floatCard",
  "floatField": "ManifestoSection-module__P_SN5a__floatField",
  "floatGlyph": "ManifestoSection-module__P_SN5a__floatGlyph",
  "floatTag": "ManifestoSection-module__P_SN5a__floatTag",
  "floatToken": "ManifestoSection-module__P_SN5a__floatToken",
  "layout": "ManifestoSection-module__P_SN5a__layout",
  "leftPinned": "ManifestoSection-module__P_SN5a__leftPinned",
  "limeAnchor": "ManifestoSection-module__P_SN5a__limeAnchor",
  "resolvedStack": "ManifestoSection-module__P_SN5a__resolvedStack",
  "rightColumn": "ManifestoSection-module__P_SN5a__rightColumn",
  "section": "ManifestoSection-module__P_SN5a__section",
  "stackPill": "ManifestoSection-module__P_SN5a__stackPill",
  "title": "ManifestoSection-module__P_SN5a__title",
});
}),
"[project]/website/src/components/sections/ManifestoSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ManifestoSection",
    ()=>ManifestoSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/data/games.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/ManifestoSection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function ManifestoSection() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const beatsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const stackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const floatCardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const floatTokenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ManifestoSection.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                motion: '(prefers-reduced-motion: no-preference)',
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "ManifestoSection.useEffect": (context)=>{
                    var _context_conditions;
                    if ((_context_conditions = context.conditions) === null || _context_conditions === void 0 ? void 0 : _context_conditions.reduced) return;
                    // Smooth scroll-linked parallax on decorative objects (no section lock/pin)
                    gsap.to(floatCardRef.current, {
                        y: -26,
                        rotate: -9,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                    gsap.to(floatTokenRef.current, {
                        y: 22,
                        rotate: 18,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                    // Subtle progressive reveal per beat card as scroll glides naturally
                    const beats = beatsRef.current.filter(Boolean);
                    beats.forEach({
                        "ManifestoSection.useEffect": (beat, idx)=>{
                            gsap.from(beat, {
                                y: 20,
                                opacity: 0,
                                duration: 0.55,
                                delay: idx * 0.06,
                                ease: 'power3.out',
                                clearProps: 'transform,opacity',
                                scrollTrigger: {
                                    trigger: beat,
                                    start: 'top 86%',
                                    toggleActions: 'play none none reverse'
                                }
                            });
                        }
                    }["ManifestoSection.useEffect"]);
                    gsap.from(stackRef.current, {
                        y: 16,
                        opacity: 0,
                        duration: 0.5,
                        ease: 'power2.out',
                        clearProps: 'transform,opacity',
                        scrollTrigger: {
                            trigger: stackRef.current,
                            start: 'top 90%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                }
            }["ManifestoSection.useEffect"]);
            return ({
                "ManifestoSection.useEffect": ()=>mm.revert()
            })["ManifestoSection.useEffect"];
        }
    }["ManifestoSection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "manifesto",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "manifesto-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].layout),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].leftPinned,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ga-micro-label",
                            children: "WHY WE BUILT GAMEALONG"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                            lineNumber: 99,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "manifesto-title",
                            className: "ga-section-title ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].title),
                            children: "THE BEST MOMENTS AREN'T PLANNED."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                            lineNumber: 100,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].limeAnchor,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "BUILT FOR REAL TABLES"
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                lineNumber: 104,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                            lineNumber: 103,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].floatField,
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: floatCardRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].floatCard,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].floatTag,
                                            children: "SECRET"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                            lineNumber: 109,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].floatGlyph,
                                            children: "?"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                            lineNumber: 110,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: floatTokenRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].floatToken,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "90"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                    lineNumber: 98,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].rightColumn,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].beatsList,
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MANIFESTO_BEATS"].map((beat, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: (el)=>{
                                        beatsRef.current[index] = el;
                                    },
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].beatCard,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ga-micro-label",
                                            children: beat.eyebrow
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                            lineNumber: 128,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].beatHeadline,
                                            children: beat.headline
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].beatDetail,
                                            children: beat.detail
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                            lineNumber: 130,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, beat.id, true, {
                                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                    lineNumber: 121,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                            lineNumber: 119,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: stackRef,
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].resolvedStack,
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stackPill,
                                    style: {
                                        background: 'var(--ga-violet)'
                                    },
                                    children: "Word Imposter"
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                    lineNumber: 136,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stackPill,
                                    style: {
                                        background: 'var(--ga-lime)',
                                        color: 'var(--ga-graphite)'
                                    },
                                    children: "Housie 90"
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                    lineNumber: 139,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$ManifestoSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stackPill,
                                    style: {
                                        background: 'var(--ga-coral)',
                                        color: 'var(--ga-graphite)'
                                    },
                                    children: "Guess Ahead"
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                                    lineNumber: 145,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                            lineNumber: 135,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
            lineNumber: 97,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/ManifestoSection.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
_s(ManifestoSection, "yp+I13HjDKA1ihSuDdfZRjxQlsA=");
_c = ManifestoSection;
var _c;
__turbopack_context__.k.register(_c, "ManifestoSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/primitives/ScrollProgress.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "bar": "ScrollProgress-module__9FsR8a__bar",
  "track": "ScrollProgress-module__9FsR8a__track",
});
}),
"[project]/website/src/motion/primitives/ScrollProgress.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollProgress",
    ()=>ScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollProgress$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/ScrollProgress.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function ScrollProgress() {
    _s();
    const barRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollProgress.useEffect": ()=>{
            const bar = barRef.current;
            if (!bar) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                motion: '(prefers-reduced-motion: no-preference)',
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "ScrollProgress.useEffect": (context)=>{
                    var _context_conditions;
                    if ((_context_conditions = context.conditions) === null || _context_conditions === void 0 ? void 0 : _context_conditions.reduced) {
                        gsap.set(bar, {
                            scaleX: 1,
                            opacity: 0.35
                        });
                        return;
                    }
                    gsap.fromTo(bar, {
                        scaleX: 0
                    }, {
                        scaleX: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: document.documentElement,
                            start: 'top top',
                            end: 'bottom bottom',
                            scrub: 0.15
                        }
                    });
                }
            }["ScrollProgress.useEffect"]);
            return ({
                "ScrollProgress.useEffect": ()=>mm.revert()
            })["ScrollProgress.useEffect"];
        }
    }["ScrollProgress.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollProgress$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].track,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: barRef,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollProgress$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].bar
        }, void 0, false, {
            fileName: "[project]/website/src/motion/primitives/ScrollProgress.tsx",
            lineNumber: 50,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/motion/primitives/ScrollProgress.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_s(ScrollProgress, "Hv2Acamn6KnGiP0x6QA3tPxAs8U=");
_c = ScrollProgress;
var _c;
__turbopack_context__.k.register(_c, "ScrollProgress");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/primitives/ParallaxLayer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ParallaxLayer",
    ()=>ParallaxLayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useParallaxLayer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useParallaxLayer.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ParallaxLayer(param) {
    let { children, depth = 'midground', yDistance, rotateDeg = 0, triggerRef, className } = param;
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useParallaxLayer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParallaxLayer"])(ref, {
        depth,
        yDistance,
        rotateDeg,
        triggerRef
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/website/src/motion/primitives/ParallaxLayer.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(ParallaxLayer, "+U6V8nFBwrig1AgWIEH5G558VOg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useParallaxLayer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParallaxLayer"]
    ];
});
_c = ParallaxLayer;
var _c;
__turbopack_context__.k.register(_c, "ParallaxLayer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/primitives/ScrollTextBand.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "accent": "ScrollTextBand-module__C_PiFq__accent",
  "band": "ScrollTextBand-module__C_PiFq__band",
  "dot": "ScrollTextBand-module__C_PiFq__dot",
  "outline": "ScrollTextBand-module__C_PiFq__outline",
  "track": "ScrollTextBand-module__C_PiFq__track",
  "word": "ScrollTextBand-module__C_PiFq__word",
});
}),
"[project]/website/src/motion/primitives/ScrollTextBand.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollTextBand",
    ()=>ScrollTextBand
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useScrollTextBand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useScrollTextBand.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/ScrollTextBand.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function ScrollTextBand(param) {
    let { words, direction = 'left', variant = 'solid', accentWord, tiltDeg = 0, distancePercent = 18 } = param;
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useScrollTextBand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScrollTextBand"])(trackRef, {
        direction,
        distancePercent,
        tiltDeg,
        triggerRef: containerRef
    });
    // Duplicate once visually so cropped edges never expose blank gutters
    const items = [
        ...words,
        ...words
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].band,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: trackRef,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].track,
            children: items.map((word, idx)=>{
                const isAccent = accentWord && word === accentWord;
                const isOutline = variant === 'outline' && !isAccent;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].word, " ").concat(isOutline ? __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].outline : '', " ").concat(isAccent ? __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].accent : ''),
                    children: [
                        word,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].dot
                        }, void 0, false, {
                            fileName: "[project]/website/src/motion/primitives/ScrollTextBand.tsx",
                            lineNumber: 49,
                            columnNumber: 15
                        }, this)
                    ]
                }, "".concat(word, "-").concat(idx), true, {
                    fileName: "[project]/website/src/motion/primitives/ScrollTextBand.tsx",
                    lineNumber: 44,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/website/src/motion/primitives/ScrollTextBand.tsx",
            lineNumber: 39,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/motion/primitives/ScrollTextBand.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(ScrollTextBand, "XsZ8jp+FZe3E/TAMrDgtnqS+Zyg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useScrollTextBand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScrollTextBand"]
    ];
});
_c = ScrollTextBand;
var _c;
__turbopack_context__.k.register(_c, "ScrollTextBand");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/primitives/HorizontalScrollSection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "footerBar": "HorizontalScrollSection-module__M6aeLq__footerBar",
  "header": "HorizontalScrollSection-module__M6aeLq__header",
  "headerText": "HorizontalScrollSection-module__M6aeLq__headerText",
  "progressFill": "HorizontalScrollSection-module__M6aeLq__progressFill",
  "progressTrack": "HorizontalScrollSection-module__M6aeLq__progressTrack",
  "section": "HorizontalScrollSection-module__M6aeLq__section",
  "stickyViewport": "HorizontalScrollSection-module__M6aeLq__stickyViewport",
  "subtitle": "HorizontalScrollSection-module__M6aeLq__subtitle",
  "track": "HorizontalScrollSection-module__M6aeLq__track",
  "trackShell": "HorizontalScrollSection-module__M6aeLq__trackShell",
});
}),
"[project]/website/src/motion/primitives/HorizontalScrollSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HorizontalScrollSection",
    ()=>HorizontalScrollSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useHorizontalTrack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useHorizontalTrack.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/HorizontalScrollSection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function HorizontalScrollSection(param) {
    let { id, eyebrow, title, subtitle, children } = param;
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressBarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handleProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "HorizontalScrollSection.useCallback[handleProgress]": (progress)=>{
            if (progressBarRef.current) {
                progressBarRef.current.style.transform = "scaleX(".concat(Math.max(0.08, progress), ")");
            }
        }
    }["HorizontalScrollSection.useCallback[handleProgress]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useHorizontalTrack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHorizontalTrack"])(sectionRef, trackRef, {
        onProgress: handleProgress,
        tailPadding: 96
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: id,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "".concat(id !== null && id !== void 0 ? id : 'gallery', "-title"),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stickyViewport,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].headerText,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ga-micro-label",
                                    children: eyebrow
                                }, void 0, false, {
                                    fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "".concat(id !== null && id !== void 0 ? id : 'gallery', "-title"),
                                    className: "ga-section-title",
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subtitle,
                            children: subtitle
                        }, void 0, false, {
                            fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].trackShell,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: trackRef,
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].track,
                        role: "region",
                        "aria-label": "Game collection",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                    lineNumber: 50,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].footerBar),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].progressTrack,
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: progressBarRef,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].progressFill
                            }, void 0, false, {
                                fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ga-micro-label",
                            children: "Scroll or swipe to explore"
                        }, void 0, false, {
                            fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
            lineNumber: 39,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/motion/primitives/HorizontalScrollSection.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(HorizontalScrollSection, "USHa1mxZm1B6F1klDkTZJNBE2jk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useHorizontalTrack$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHorizontalTrack"]
    ];
});
_c = HorizontalScrollSection;
var _c;
__turbopack_context__.k.register(_c, "HorizontalScrollSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/primitives/Card3D.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card3D",
    ()=>Card3D
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useCardDepth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useCardDepth.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Card3D(param) {
    let { children, className, maxTiltDeg = 5, enterRotateX = 7, enableHoverTilt = true } = param;
    _s();
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useCardDepth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCardDepth"])(cardRef, {
        maxTiltDeg,
        enterRotateX,
        enableHoverTilt
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            perspective: '1200px'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: cardRef,
            className: className,
            style: {
                transformStyle: 'preserve-3d'
            },
            children: children
        }, void 0, false, {
            fileName: "[project]/website/src/motion/primitives/Card3D.tsx",
            lineNumber: 26,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/motion/primitives/Card3D.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(Card3D, "FMDEPXnP4VrDLKYVIR6bwl83rX4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useCardDepth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCardDepth"]
    ];
});
_c = Card3D;
var _c;
__turbopack_context__.k.register(_c, "Card3D");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/primitives/Reveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Reveal",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useReveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/useReveal.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Reveal(param) {
    let { children, className, y = 26, delay = 0, once = true } = param;
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useReveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReveal"])(ref, {
        y,
        delay,
        once
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/website/src/motion/primitives/Reveal.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(Reveal, "NlTOK5efGipBS1fW5nhUUxSdKOY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$useReveal$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReveal"]
    ];
});
_c = Reveal;
var _c;
__turbopack_context__.k.register(_c, "Reveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/motion/primitives/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/ScrollProgress.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$SmoothScrollProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/SmoothScrollProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ParallaxLayer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/ParallaxLayer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/ScrollTextBand.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/HorizontalScrollSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Card3D$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/Card3D.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/Reveal.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/GameGallerySection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "accent_coral": "GameGallerySection-module__bqtvaW__accent_coral",
  "accent_lime": "GameGallerySection-module__bqtvaW__accent_lime",
  "accent_violet": "GameGallerySection-module__bqtvaW__accent_violet",
  "artSvg": "GameGallerySection-module__bqtvaW__artSvg",
  "artWrap": "GameGallerySection-module__bqtvaW__artWrap",
  "badge": "GameGallerySection-module__bqtvaW__badge",
  "card": "GameGallerySection-module__bqtvaW__card",
  "cardBody": "GameGallerySection-module__bqtvaW__cardBody",
  "cardMeta": "GameGallerySection-module__bqtvaW__cardMeta",
  "cardSummary": "GameGallerySection-module__bqtvaW__cardSummary",
  "cardTitle": "GameGallerySection-module__bqtvaW__cardTitle",
  "cardTop": "GameGallerySection-module__bqtvaW__cardTop",
  "discoverLink": "GameGallerySection-module__bqtvaW__discoverLink",
  "indexChip": "GameGallerySection-module__bqtvaW__indexChip",
  "modePill": "GameGallerySection-module__bqtvaW__modePill",
  "modesWrap": "GameGallerySection-module__bqtvaW__modesWrap",
  "playerChip": "GameGallerySection-module__bqtvaW__playerChip",
});
}),
"[project]/website/src/components/sections/GameGallerySection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GameGallerySection",
    ()=>GameGallerySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down-right.js [app-client] (ecmascript) <export default as ArrowDownRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/data/games.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/HorizontalScrollSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/GameGallerySection.module.css [app-client] (css module)");
'use client';
;
;
;
;
;
function GameCardArtwork(param) {
    let { id } = param;
    if (id === 'word-imposter') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 280 170",
            fill: "none",
            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].artSvg,
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "28",
                    y: "24",
                    width: "118",
                    height: "132",
                    rx: "20",
                    transform: "rotate(-8 87 90)",
                    fill: "#7654E8"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "134",
                    y: "18",
                    width: "118",
                    height: "132",
                    rx: "20",
                    transform: "rotate(6 193 84)",
                    fill: "#F4F0E6"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "82",
                    cy: "84",
                    r: "18",
                    fill: "#FF704B"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "192",
                    cy: "88",
                    r: "20",
                    fill: "#DFFF47"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                    lineNumber: 15,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "158",
                    y: "42",
                    width: "68",
                    height: "12",
                    rx: "6",
                    transform: "rotate(6 192 48)",
                    fill: "#17171D"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
            lineNumber: 11,
            columnNumber: 7
        }, this);
    }
    if (id === 'housie') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 280 170",
            fill: "none",
            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].artSvg,
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "20",
                    y: "34",
                    width: "240",
                    height: "114",
                    rx: "18",
                    transform: "rotate(-3 140 91)",
                    fill: "#7654E8",
                    fillOpacity: "0.45"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "18",
                    y: "24",
                    width: "244",
                    height: "118",
                    rx: "18",
                    fill: "#F4F0E6"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                [
                    0,
                    1,
                    2,
                    3,
                    4
                ].map((col)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: 32 + col * 44,
                        y: 42,
                        width: "36",
                        height: "34",
                        rx: "8",
                        fill: col % 2 === 0 ? '#DFFF47' : 'rgba(23,23,29,0.1)'
                    }, col, false, {
                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this)),
                [
                    0,
                    1,
                    2,
                    3,
                    4
                ].map((col)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: 32 + col * 44,
                        y: 86,
                        width: "36",
                        height: "34",
                        rx: "8",
                        fill: col === 1 || col === 3 ? '#DFFF47' : 'rgba(23,23,29,0.1)'
                    }, col, false, {
                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 280 170",
        fill: "none",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].artSvg,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "34",
                y: "28",
                width: "212",
                height: "118",
                rx: "24",
                transform: "rotate(-5 140 87)",
                fill: "#FF704B"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "42",
                y: "32",
                width: "196",
                height: "110",
                rx: "20",
                fill: "#17171D",
                stroke: "#F4F0E6",
                strokeOpacity: "0.35",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "78",
                y: "74",
                width: "124",
                height: "24",
                rx: "12",
                fill: "#DFFF47"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "222",
                cy: "48",
                r: "7",
                fill: "#DFFF47"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c = GameCardArtwork;
function GameGallerySection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$HorizontalScrollSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HorizontalScrollSection"], {
        id: "games",
        eyebrow: "THE GAME UNIVERSE",
        title: "THREE WAYS TO START TROUBLE.",
        subtitle: "Every game in GameAlong is built for groups—never solo grinding. Scroll across the lineup or jump into each scene below.",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_UNIVERSE"].map((game, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                "data-gallery-card": true,
                className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"]["accent_".concat(game.accent)]),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardTop,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].indexChip,
                                children: [
                                    "0",
                                    idx + 1
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].badge,
                                children: game.highlightBadge
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                        lineNumber: 86,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].artWrap,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GameCardArtwork, {
                            id: game.id
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                            lineNumber: 92,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardBody,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ga-micro-label",
                                children: game.shortTag
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardTitle,
                                children: game.name
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 97,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardSummary,
                                children: game.summary
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 98,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardMeta,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].playerChip,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                        size: 14,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                        lineNumber: 103,
                                        columnNumber: 15
                                    }, this),
                                    game.playerCount
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].modesWrap,
                                children: game.modes.map((mode)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].modePill,
                                        children: mode
                                    }, mode, false, {
                                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                        lineNumber: 108,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: game.demoAnchor,
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$GameGallerySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].discoverLink,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Inspect ",
                                    game.name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 116,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownRight$3e$__["ArrowDownRight"], {
                                size: 17,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                                lineNumber: 117,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this)
                ]
            }, game.id, true, {
                fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
                lineNumber: 81,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/GameGallerySection.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
_c1 = GameGallerySection;
var _c, _c1;
__turbopack_context__.k.register(_c, "GameCardArtwork");
__turbopack_context__.k.register(_c1, "GameGallerySection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/demos/WordImposterDemo.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "avatar": "WordImposterDemo-module__z2ZiXW__avatar",
  "avatarSuspect": "WordImposterDemo-module__z2ZiXW__avatarSuspect",
  "avatarsRow": "WordImposterDemo-module__z2ZiXW__avatarsRow",
  "backFace": "WordImposterDemo-module__z2ZiXW__backFace",
  "body": "WordImposterDemo-module__z2ZiXW__body",
  "cardArena": "WordImposterDemo-module__z2ZiXW__cardArena",
  "cardFoot": "WordImposterDemo-module__z2ZiXW__cardFoot",
  "clueHint": "WordImposterDemo-module__z2ZiXW__clueHint",
  "clueMask": "WordImposterDemo-module__z2ZiXW__clueMask",
  "clueWord": "WordImposterDemo-module__z2ZiXW__clueWord",
  "copyCol": "WordImposterDemo-module__z2ZiXW__copyCol",
  "crewTag": "WordImposterDemo-module__z2ZiXW__crewTag",
  "face": "WordImposterDemo-module__z2ZiXW__face",
  "flipCard": "WordImposterDemo-module__z2ZiXW__flipCard",
  "flipPerspective": "WordImposterDemo-module__z2ZiXW__flipPerspective",
  "frontFace": "WordImposterDemo-module__z2ZiXW__frontFace",
  "grid": "WordImposterDemo-module__z2ZiXW__grid",
  "imposterCard": "WordImposterDemo-module__z2ZiXW__imposterCard",
  "imposterHead": "WordImposterDemo-module__z2ZiXW__imposterHead",
  "imposterSub": "WordImposterDemo-module__z2ZiXW__imposterSub",
  "imposterTitle": "WordImposterDemo-module__z2ZiXW__imposterTitle",
  "modesMeta": "WordImposterDemo-module__z2ZiXW__modesMeta",
  "secretChip": "WordImposterDemo-module__z2ZiXW__secretChip",
  "section": "WordImposterDemo-module__z2ZiXW__section",
  "stageCol": "WordImposterDemo-module__z2ZiXW__stageCol",
  "tag": "WordImposterDemo-module__z2ZiXW__tag",
});
}),
"[project]/website/src/components/sections/demos/WordImposterDemo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WordImposterDemo",
    ()=>WordImposterDemo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-client] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/Reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/demos/WordImposterDemo.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const ABSTRACT_PLAYERS = [
    'P1',
    'P2',
    'P3',
    'P4',
    'P5'
];
function WordImposterDemo() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const flipCardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const imposterCardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const secretMarkerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const avatarsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WordImposterDemo.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "WordImposterDemo.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    // Parallax separation between imposter back card & crew card
                    gsap.fromTo(imposterCardRef.current, {
                        x: -18,
                        y: 20,
                        rotate: -10
                    }, {
                        x: 18,
                        y: -24,
                        rotate: -4,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            end: 'bottom 25%',
                            scrub: true
                        }
                    });
                    // One-time deliberate card flip when the card enters viewing center
                    gsap.fromTo(flipCardRef.current, {
                        rotateY: -180
                    }, {
                        rotateY: 0,
                        duration: 0.85,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: flipCardRef.current,
                            start: 'top 72%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                    // Secret marker nudges gently with scroll
                    gsap.fromTo(secretMarkerRef.current, {
                        y: 18
                    }, {
                        y: -18,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                    // Abstract player silhouettes stagger into frame
                    const avatars = avatarsRef.current.filter(Boolean);
                    gsap.from(avatars, {
                        y: 16,
                        opacity: 0,
                        duration: 0.45,
                        stagger: 0.06,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 65%',
                            toggleActions: 'play none none none'
                        }
                    });
                }
            }["WordImposterDemo.useEffect"]);
            return ({
                "WordImposterDemo.useEffect": ()=>mm.revert()
            })["WordImposterDemo.useEffect"];
        }
    }["WordImposterDemo.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "demo-imposter",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "imposter-demo-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].grid),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Reveal"], {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].copyCol,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tag,
                            children: "01 · WORD IMPOSTER · 4–10 PLAYERS"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                            lineNumber: 114,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "imposter-demo-title",
                            className: "ga-section-title",
                            children: "EVERYONE KNOWS THE WORD. ONE PERSON DOESN'T."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].body,
                            children: "Crewmates receive the same secret word; the Imposter only gets a vague category hint. Give one-word or spoken clues, spot the bluff, and vote before the Imposter reaches parity or guesses the word."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                            lineNumber: 118,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].modesMeta,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Classic · Quick · One-Word · No Repeat · Blind Vote · Chaos"
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "sr-only",
                            children: "Word Imposter supports 4 to 10 players across Pass and Play offline mode, Online private rooms, and Android Play Nearby."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                            lineNumber: 128,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stageCol,
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardArena,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: imposterCardRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].imposterCard,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].imposterHead,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                    lineNumber: 139,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "IMPOSTER ROLE"
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                    lineNumber: 140,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].imposterTitle,
                                            children: "ONLY A HINT."
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                            lineNumber: 142,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].imposterSub,
                                            children: "Listen closely. Blend in. Don't hesitate."
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                            lineNumber: 143,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                    lineNumber: 137,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].flipPerspective,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: flipCardRef,
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].flipCard,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].face, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].frontFace),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].crewTag,
                                                        children: "CREWMATE CARD"
                                                    }, void 0, false, {
                                                        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                        lineNumber: 151,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].clueMask,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].clueWord,
                                                                children: "SECRET WORD"
                                                            }, void 0, false, {
                                                                fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                                lineNumber: 153,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].clueHint,
                                                                children: "Only crewmates see this"
                                                            }, void 0, false, {
                                                                fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                                lineNumber: 154,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                        lineNumber: 152,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardFoot,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "ROUND 01"
                                                            }, void 0, false, {
                                                                fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                                lineNumber: 157,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "PASS & PLAY · ONLINE"
                                                            }, void 0, false, {
                                                                fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                                lineNumber: 158,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                        lineNumber: 156,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                lineNumber: 150,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].face, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].backFace),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                                        size: 28
                                                    }, void 0, false, {
                                                        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                        lineNumber: 164,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "TAP TO PEEK"
                                                    }, void 0, false, {
                                                        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                        lineNumber: 165,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                                lineNumber: 163,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                        lineNumber: 148,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                    lineNumber: 147,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: secretMarkerRef,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].secretChip,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "HINT ONLY"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                        lineNumber: 172,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                            lineNumber: 135,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].avatarsRow,
                            children: ABSTRACT_PLAYERS.map((label, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    ref: (el)=>{
                                        avatarsRef.current[i] = el;
                                    },
                                    className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].avatar, " ").concat(i === 3 ? __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$WordImposterDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].avatarSuspect : ''),
                                    children: label
                                }, label, false, {
                                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                                    lineNumber: 179,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
                    lineNumber: 134,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
            lineNumber: 112,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/demos/WordImposterDemo.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
}
_s(WordImposterDemo, "FufCrt+Nu+WF3J62jyHvAGR+P/8=");
_c = WordImposterDemo;
var _c;
__turbopack_context__.k.register(_c, "WordImposterDemo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/demos/HousieDemo.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "backdropCard": "HousieDemo-module__37g4-a__backdropCard",
  "body": "HousieDemo-module__37g4-a__body",
  "cell": "HousieDemo-module__37g4-a__cell",
  "cellEmpty": "HousieDemo-module__37g4-a__cellEmpty",
  "cellExtraMarked": "HousieDemo-module__37g4-a__cellExtraMarked",
  "cellTopMarked": "HousieDemo-module__37g4-a__cellTopMarked",
  "claimPill": "HousieDemo-module__37g4-a__claimPill",
  "copyCol": "HousieDemo-module__37g4-a__copyCol",
  "grid": "HousieDemo-module__37g4-a__grid",
  "gridRows": "HousieDemo-module__37g4-a__gridRows",
  "section": "HousieDemo-module__37g4-a__section",
  "tag": "HousieDemo-module__37g4-a__tag",
  "ticket": "HousieDemo-module__37g4-a__ticket",
  "ticketBrand": "HousieDemo-module__37g4-a__ticketBrand",
  "ticketCol": "HousieDemo-module__37g4-a__ticketCol",
  "ticketFoot": "HousieDemo-module__37g4-a__ticketFoot",
  "ticketHead": "HousieDemo-module__37g4-a__ticketHead",
  "ticketRow": "HousieDemo-module__37g4-a__ticketRow",
  "ticketStage": "HousieDemo-module__37g4-a__ticketStage",
  "topLineGlow": "HousieDemo-module__37g4-a__topLineGlow",
  "truthBadge": "HousieDemo-module__37g4-a__truthBadge",
});
}),
"[project]/website/src/components/sections/demos/HousieDemo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HousieDemo",
    ()=>HousieDemo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/Reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/demos/HousieDemo.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
// Decorative sample 3x9 Housie ticket (numbers 1-90 column buckets, illustrative only)
const SAMPLE_TICKET = [
    [
        4,
        null,
        23,
        null,
        41,
        null,
        62,
        74,
        null
    ],
    [
        null,
        15,
        null,
        36,
        48,
        55,
        null,
        null,
        88
    ],
    [
        9,
        19,
        null,
        39,
        null,
        59,
        null,
        79,
        null
    ]
];
// Top row numbers light up sequentially as the scroll scene plays
const TOP_ROW_MARKS = new Set([
    4,
    23,
    41,
    62,
    74
]);
const EXTRA_MARKS = new Set([
    15,
    55,
    39
]);
function HousieDemo() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ticketRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const topLineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const claimPillRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HousieDemo.useEffect": ()=>{
            const section = sectionRef.current;
            const ticket = ticketRef.current;
            if (!section || !ticket) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "HousieDemo.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    // 1. Ticket straightens from an angled perspective into face-on composition
                    gsap.fromTo(ticket, {
                        rotateX: 16,
                        rotateZ: -4,
                        scale: 0.94
                    }, {
                        rotateX: 0,
                        rotateZ: 0,
                        scale: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            end: 'center center',
                            scrub: true
                        }
                    });
                    // 2. Top-line numbers mark in lime sequentially
                    const markedCells = ticket.querySelectorAll('[data-housie-mark]');
                    gsap.fromTo(markedCells, {
                        backgroundColor: 'rgba(23, 23, 29, 0.08)',
                        scale: 0.94
                    }, {
                        backgroundColor: '#DFFF47',
                        scale: 1,
                        stagger: 0.14,
                        duration: 0.4,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: ticket,
                            start: 'top 68%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                    // 3. Top line highlight & claim pill appear after marks
                    gsap.fromTo([
                        topLineRef.current,
                        claimPillRef.current
                    ], {
                        opacity: 0,
                        y: 10
                    }, {
                        opacity: 1,
                        y: 0,
                        duration: 0.45,
                        stagger: 0.1,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: ticket,
                            start: 'top 56%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                }
            }["HousieDemo.useEffect"]);
            return ({
                "HousieDemo.useEffect": ()=>mm.revert()
            })["HousieDemo.useEffect"];
        }
    }["HousieDemo.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "demo-housie",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "housie-demo-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].grid),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ticketCol,
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ticketStage,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].backdropCard
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                lineNumber: 113,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: ticketRef,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ticket,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ticketHead,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ticketBrand,
                                                children: "HOUSIE 90 · SAMPLE TICKET"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                lineNumber: 117,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                ref: claimPillRef,
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].claimPill,
                                                children: "TOP LINE CLAIMED"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                lineNumber: 118,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                        lineNumber: 116,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].gridRows,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                ref: topLineRef,
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].topLineGlow
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                lineNumber: 124,
                                                columnNumber: 17
                                            }, this),
                                            SAMPLE_TICKET.map((row, rowIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ticketRow,
                                                    children: row.map((num, colIdx)=>{
                                                        const isTopMark = num !== null && TOP_ROW_MARKS.has(num);
                                                        const isExtra = num !== null && EXTRA_MARKS.has(num);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            "data-housie-mark": isTopMark ? 'top' : undefined,
                                                            className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cell, " ").concat(num === null ? __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cellEmpty : '', " ").concat(isTopMark ? __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cellTopMarked : '', " ").concat(isExtra ? __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cellExtraMarked : ''),
                                                            children: num !== null && num !== void 0 ? num : ''
                                                        }, "".concat(rowIdx, "-").concat(colIdx), false, {
                                                            fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                            lineNumber: 131,
                                                            columnNumber: 25
                                                        }, this);
                                                    })
                                                }, rowIdx, false, {
                                                    fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                    lineNumber: 126,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                        lineNumber: 123,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ticketFoot,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "EARLY 5"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                lineNumber: 145,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "FOUR CORNERS"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                lineNumber: 146,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "LINES"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                lineNumber: 147,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "FULL HOUSE"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                                lineNumber: 148,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                        lineNumber: 144,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                lineNumber: 115,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                        lineNumber: 112,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                    lineNumber: 111,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Reveal"], {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].copyCol,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tag,
                            children: "02 · HOUSIE 90 · 2–20 PLAYERS"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                            lineNumber: 155,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "housie-demo-title",
                            className: "ga-section-title",
                            children: "THE NUMBER IS CALLED. EVERYONE IS WATCHING."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].body,
                            children: "Live 1–90 draws sync across every phone in the room. Tap numbers on up to two 3×9 tickets, call out claims in real time, and watch every pattern verified automatically."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HousieDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].truthBadge,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Online private rooms & Android Play Nearby · Multiplayer only"
                            }, void 0, false, {
                                fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                                lineNumber: 165,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                            lineNumber: 164,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "sr-only",
                            children: "Housie 90 is a multiplayer online and Android Play Nearby game for 2 to 20 players with 1 to 90 number draws and Early Five, Four Corners, Lines, and Full House claims."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                            lineNumber: 168,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
                    lineNumber: 154,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
            lineNumber: 110,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/demos/HousieDemo.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
_s(HousieDemo, "PB2uzgEouMCvwt4/BY/bScitJjU=");
_c = HousieDemo;
var _c;
__turbopack_context__.k.register(_c, "HousieDemo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/demos/HeadsUpDemo.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "body": "HeadsUpDemo-module__dF3pIa__body",
  "bubbleLeft": "HeadsUpDemo-module__dF3pIa__bubbleLeft",
  "bubbleRight": "HeadsUpDemo-module__dF3pIa__bubbleRight",
  "cardTop": "HeadsUpDemo-module__dF3pIa__cardTop",
  "copyCol": "HeadsUpDemo-module__dF3pIa__copyCol",
  "deckLabel": "HeadsUpDemo-module__dF3pIa__deckLabel",
  "grid": "HeadsUpDemo-module__dF3pIa__grid",
  "metaRow": "HeadsUpDemo-module__dF3pIa__metaRow",
  "modeChip": "HeadsUpDemo-module__dF3pIa__modeChip",
  "perspectiveWrap": "HeadsUpDemo-module__dF3pIa__perspectiveWrap",
  "promptCenter": "HeadsUpDemo-module__dF3pIa__promptCenter",
  "promptHint": "HeadsUpDemo-module__dF3pIa__promptHint",
  "promptWord": "HeadsUpDemo-module__dF3pIa__promptWord",
  "reactionBubble": "HeadsUpDemo-module__dF3pIa__reactionBubble",
  "scorePill": "HeadsUpDemo-module__dF3pIa__scorePill",
  "section": "HeadsUpDemo-module__dF3pIa__section",
  "stageCol": "HeadsUpDemo-module__dF3pIa__stageCol",
  "tag": "HeadsUpDemo-module__dF3pIa__tag",
  "tiltCorrect": "HeadsUpDemo-module__dF3pIa__tiltCorrect",
  "tiltPill": "HeadsUpDemo-module__dF3pIa__tiltPill",
  "tiltRow": "HeadsUpDemo-module__dF3pIa__tiltRow",
  "tiltSkip": "HeadsUpDemo-module__dF3pIa__tiltSkip",
  "timerChip": "HeadsUpDemo-module__dF3pIa__timerChip",
  "wordCard": "HeadsUpDemo-module__dF3pIa__wordCard",
});
}),
"[project]/website/src/components/sections/demos/HeadsUpDemo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HeadsUpDemo",
    ()=>HeadsUpDemo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$timer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Timer$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/timer.js [app-client] (ecmascript) <export default as Timer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/Reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/demos/HeadsUpDemo.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function HeadsUpDemo() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const phoneCardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const correctBadgeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const skipBadgeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bubbleLeftRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bubbleRightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeadsUpDemo.useEffect": ()=>{
            const section = sectionRef.current;
            const card = phoneCardRef.current;
            if (!section || !card) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "HeadsUpDemo.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    // Scrubbed tilt sequence: neutral -> tilt down (CORRECT) -> tilt up (SKIP) -> settle
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 70%',
                            end: 'bottom 30%',
                            scrub: 0.6
                        }
                    });
                    tl.fromTo(card, {
                        y: 36,
                        rotateX: 12
                    }, {
                        y: 0,
                        rotateX: 0,
                        duration: 0.6
                    }).to(card, {
                        rotateX: -22,
                        rotateZ: -3,
                        duration: 1
                    }).fromTo(correctBadgeRef.current, {
                        scale: 0.85,
                        opacity: 0.4
                    }, {
                        scale: 1.08,
                        opacity: 1,
                        duration: 0.7
                    }, '<').to(card, {
                        rotateX: 20,
                        rotateZ: 3,
                        duration: 1
                    }).fromTo(skipBadgeRef.current, {
                        scale: 0.85,
                        opacity: 0.4
                    }, {
                        scale: 1.08,
                        opacity: 1,
                        duration: 0.7
                    }, '<').to(card, {
                        rotateX: 0,
                        rotateZ: 0,
                        duration: 0.7
                    });
                    gsap.to(bubbleLeftRef.current, {
                        y: -30,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                    gsap.to(bubbleRightRef.current, {
                        y: 28,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                }
            }["HeadsUpDemo.useEffect"]);
            return ({
                "HeadsUpDemo.useEffect": ()=>mm.revert()
            })["HeadsUpDemo.useEffect"];
        }
    }["HeadsUpDemo.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "demo-heads-up",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "headsup-demo-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].grid),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Reveal"], {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].copyCol,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tag,
                            children: "03 · GUESS AHEAD · 2–12 PLAYERS"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 98,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "headsup-demo-title",
                            className: "ga-section-title",
                            children: "HOLD IT UP. GET THEM GUESSING."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 99,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].body,
                            children: "Place the phone on your forehead while everyone else shouts, acts, and hums clues. Tilt forward when you nail it, tilt back to pass—or tap on-screen if you prefer manual controls."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].metaRow,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].timerChip,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$timer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Timer$3e$__["Timer"], {
                                            size: 15,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                            lineNumber: 110,
                                            columnNumber: 15
                                        }, this),
                                        "60s default round"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].modeChip,
                                    children: "Pass & Play · Classic & Team Rotation"
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "sr-only",
                            children: "Guess Ahead is an offline Pass and Play forehead word-acting game for 2 to 12 players with a 60-second default round timer and tilt gestures for Correct and Skip."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                    lineNumber: 97,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stageCol,
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: bubbleLeftRef,
                            className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].reactionBubble, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].bubbleLeft),
                            children: "“ACT IT!”"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: bubbleRightRef,
                            className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].reactionBubble, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].bubbleRight),
                            children: "“SO CLOSE!”"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].perspectiveWrap,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: phoneCardRef,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wordCard,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardTop,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].deckLabel,
                                                children: "FOREHEAD CARD · 0:42"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                lineNumber: 133,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].scorePill,
                                                children: "SCORE +4"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                lineNumber: 134,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                        lineNumber: 132,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].promptCenter,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].promptWord,
                                                children: "CHARADES"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                lineNumber: 138,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].promptHint,
                                                children: "Original GameAlong decks + custom cards"
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                lineNumber: 139,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                        lineNumber: 137,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tiltRow,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                ref: correctBadgeRef,
                                                className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tiltPill, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tiltCorrect),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                                        size: 15
                                                    }, void 0, false, {
                                                        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                        lineNumber: 144,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "TILT DOWN · CORRECT"
                                                    }, void 0, false, {
                                                        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                        lineNumber: 145,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                lineNumber: 143,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                ref: skipBadgeRef,
                                                className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tiltPill, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$demos$2f$HeadsUpDemo$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tiltSkip),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                                        size: 15
                                                    }, void 0, false, {
                                                        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                        lineNumber: 148,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "TILT UP · SKIP"
                                                    }, void 0, false, {
                                                        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                        lineNumber: 149,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                                lineNumber: 147,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                        lineNumber: 142,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
                    lineNumber: 122,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
            lineNumber: 96,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/demos/HeadsUpDemo.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
_s(HeadsUpDemo, "8WYOYlAYJSUnvD3JNSReoe6OlWM=");
_c = HeadsUpDemo;
var _c;
__turbopack_context__.k.register(_c, "HeadsUpDemo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/PlayModesSection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "accent_coral": "PlayModesSection-module__GYQv_W__accent_coral",
  "accent_lime": "PlayModesSection-module__GYQv_W__accent_lime",
  "accent_violet": "PlayModesSection-module__GYQv_W__accent_violet",
  "badge": "PlayModesSection-module__GYQv_W__badge",
  "card": "PlayModesSection-module__GYQv_W__card",
  "cardTitle": "PlayModesSection-module__GYQv_W__cardTitle",
  "cardTop": "PlayModesSection-module__GYQv_W__cardTop",
  "cardsGrid": "PlayModesSection-module__GYQv_W__cardsGrid",
  "copy": "PlayModesSection-module__GYQv_W__copy",
  "desc": "PlayModesSection-module__GYQv_W__desc",
  "diagramBox": "PlayModesSection-module__GYQv_W__diagramBox",
  "diagramSvg": "PlayModesSection-module__GYQv_W__diagramSvg",
  "header": "PlayModesSection-module__GYQv_W__header",
  "modeIcon": "PlayModesSection-module__GYQv_W__modeIcon",
  "section": "PlayModesSection-module__GYQv_W__section",
  "supported": "PlayModesSection-module__GYQv_W__supported",
  "supportedList": "PlayModesSection-module__GYQv_W__supportedList",
});
}),
"[project]/website/src/components/sections/PlayModesSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlayModesSection",
    ()=>PlayModesSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.js [app-client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/radio.js [app-client] (ecmascript) <export default as Radio>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/data/games.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/PlayModesSection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function ModeDiagram(param) {
    let { id } = param;
    if (id === 'pass-and-play') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 180 76",
            fill: "none",
            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].diagramSvg,
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "66",
                    y: "10",
                    width: "48",
                    height: "56",
                    rx: "10",
                    fill: "#17171D",
                    stroke: "#FF704B",
                    strokeWidth: "2"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M22 38H54M126 38H158",
                    stroke: "#F4F0E6",
                    strokeOpacity: "0.4",
                    strokeWidth: "2",
                    strokeDasharray: "4 4"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "18",
                    cy: "38",
                    r: "8",
                    fill: "#F4F0E6",
                    fillOpacity: "0.7"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 15,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "162",
                    cy: "38",
                    r: "8",
                    fill: "#FF704B"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this);
    }
    if (id === 'online') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 180 76",
            fill: "none",
            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].diagramSvg,
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "90",
                    cy: "38",
                    r: "16",
                    fill: "#DFFF47"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "36",
                    y1: "20",
                    x2: "76",
                    y2: "32",
                    stroke: "#F4F0E6",
                    strokeOpacity: "0.4",
                    strokeWidth: "1.8"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "144",
                    y1: "20",
                    x2: "104",
                    y2: "32",
                    stroke: "#F4F0E6",
                    strokeOpacity: "0.4",
                    strokeWidth: "1.8"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "36",
                    y1: "58",
                    x2: "76",
                    y2: "44",
                    stroke: "#F4F0E6",
                    strokeOpacity: "0.4",
                    strokeWidth: "1.8"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "144",
                    y1: "58",
                    x2: "104",
                    y2: "44",
                    stroke: "#F4F0E6",
                    strokeOpacity: "0.4",
                    strokeWidth: "1.8"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 27,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "30",
                    cy: "18",
                    r: "8",
                    fill: "#F4F0E6"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "150",
                    cy: "18",
                    r: "8",
                    fill: "#F4F0E6"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "30",
                    cy: "58",
                    r: "8",
                    fill: "#7654E8"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "150",
                    cy: "58",
                    r: "8",
                    fill: "#FF704B"
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 180 76",
        fill: "none",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].diagramSvg,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "90",
                cy: "38",
                r: "30",
                stroke: "#7654E8",
                strokeOpacity: "0.4",
                strokeWidth: "1.5",
                strokeDasharray: "4 4"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "90",
                cy: "38",
                r: "18",
                stroke: "#DFFF47",
                strokeOpacity: "0.65",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "79",
                y: "23",
                width: "22",
                height: "30",
                rx: "5",
                fill: "#17171D",
                stroke: "#DFFF47",
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "32",
                cy: "38",
                r: "8",
                fill: "#7654E8"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "148",
                cy: "38",
                r: "8",
                fill: "#FF704B"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_c = ModeDiagram;
function ModeIcon(param) {
    let { id } = param;
    if (id === 'pass-and-play') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
        size: 16,
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
        lineNumber: 47,
        columnNumber: 38
    }, this);
    if (id === 'online') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
        size: 16,
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
        lineNumber: 48,
        columnNumber: 31
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__["Radio"], {
        size: 16,
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
        lineNumber: 49,
        columnNumber: 10
    }, this);
}
_c1 = ModeIcon;
function PlayModesSection() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PlayModesSection.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                motion: '(prefers-reduced-motion: no-preference)',
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "PlayModesSection.useEffect": (context)=>{
                    var _context_conditions;
                    if ((_context_conditions = context.conditions) === null || _context_conditions === void 0 ? void 0 : _context_conditions.reduced) return;
                    const cards = cardsRef.current.filter(Boolean);
                    gsap.from(cards, {
                        y: 22,
                        opacity: 0,
                        duration: 0.55,
                        stagger: 0.1,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 76%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                }
            }["PlayModesSection.useEffect"]);
            return ({
                "PlayModesSection.useEffect": ()=>mm.revert()
            })["PlayModesSection.useEffect"];
        }
    }["PlayModesSection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "modes",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "modes-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "ga-container",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ga-micro-label",
                            children: "FLEXIBLE SESSIONS"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                            lineNumber: 99,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "modes-title",
                            className: "ga-section-title",
                            children: "THREE WAYS TO PLAY."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                            lineNumber: 100,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 98,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardsGrid,
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PLAY_MODES"].map((mode, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            ref: (el)=>{
                                cardsRef.current[idx] = el;
                            },
                            className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].card, " ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"]["accent_".concat(mode.accent)]),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardTop,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].modeIcon,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ModeIcon, {
                                                id: mode.id
                                            }, void 0, false, {
                                                fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                                lineNumber: 116,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                            lineNumber: 115,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].badge,
                                            children: mode.badge
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                            lineNumber: 118,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                    lineNumber: 114,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].diagramBox,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ModeDiagram, {
                                        id: mode.id
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                        lineNumber: 122,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                    lineNumber: 121,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].copy,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cardTitle,
                                            children: mode.title
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                            lineNumber: 126,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].desc,
                                            children: mode.description
                                        }, void 0, false, {
                                            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                            lineNumber: 127,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                    lineNumber: 125,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].supported,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayModesSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].supportedList,
                                        children: mode.supportedGames
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                        lineNumber: 131,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                                    lineNumber: 130,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, mode.id, true, {
                            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                            lineNumber: 107,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
                    lineNumber: 105,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
            lineNumber: 97,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/PlayModesSection.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
_s(PlayModesSection, "A4G9awTPgIS/dwe/8+wsXaOsfYo=");
_c2 = PlayModesSection;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ModeDiagram");
__turbopack_context__.k.register(_c1, "ModeIcon");
__turbopack_context__.k.register(_c2, "PlayModesSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/PlayNearbySection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "body": "PlayNearbySection-module__UugcYW__body",
  "copyCol": "PlayNearbySection-module__UugcYW__copyCol",
  "eyebrowPill": "PlayNearbySection-module__UugcYW__eyebrowPill",
  "grid": "PlayNearbySection-module__UugcYW__grid",
  "lobbyBar": "PlayNearbySection-module__UugcYW__lobbyBar",
  "lobbyCode": "PlayNearbySection-module__UugcYW__lobbyCode",
  "lobbyStatus": "PlayNearbySection-module__UugcYW__lobbyStatus",
  "meshSvg": "PlayNearbySection-module__UugcYW__meshSvg",
  "platformNote": "PlayNearbySection-module__UugcYW__platformNote",
  "section": "PlayNearbySection-module__UugcYW__section",
  "stageCard": "PlayNearbySection-module__UugcYW__stageCard",
  "visualCol": "PlayNearbySection-module__UugcYW__visualCol",
});
}),
"[project]/website/src/components/sections/PlayNearbySection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlayNearbySection",
    ()=>PlayNearbySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bluetooth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bluetooth$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bluetooth.js [app-client] (ecmascript) <export default as Bluetooth>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__WifiOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wifi-off.js [app-client] (ecmascript) <export default as WifiOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/Reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/PlayNearbySection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const PEER_NODES = [
    {
        id: 'P1',
        cx: 74,
        cy: 66,
        fill: '#7654E8',
        label: 'Aarav'
    },
    {
        id: 'P2',
        cx: 286,
        cy: 70,
        fill: '#FF704B',
        label: 'Diya'
    },
    {
        id: 'P3',
        cx: 80,
        cy: 214,
        fill: '#DFFF47',
        label: 'Kabir'
    },
    {
        id: 'P4',
        cx: 280,
        cy: 210,
        fill: '#F4F0E6',
        label: 'Meera'
    }
];
function PlayNearbySection() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const svgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lobbyCardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PlayNearbySection.useEffect": ()=>{
            const section = sectionRef.current;
            const svg = svgRef.current;
            if (!section || !svg) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "PlayNearbySection.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    const nodes = svg.querySelectorAll('[data-peer-node]');
                    const links = svg.querySelectorAll('[data-peer-link]');
                    const ring = svg.querySelector('[data-pulse-ring]');
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 72%',
                            end: 'bottom 40%',
                            scrub: 0.6
                        }
                    });
                    tl.from(nodes, {
                        scale: 0.5,
                        opacity: 0,
                        stagger: 0.12,
                        transformOrigin: 'center center'
                    }).from(links, {
                        opacity: 0,
                        stagger: 0.1
                    }, '<0.15').fromTo(lobbyCardRef.current, {
                        y: 20,
                        opacity: 0.45
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: 0.7
                    }, '<0.2');
                    if (ring) {
                        gsap.fromTo(ring, {
                            scale: 0.85,
                            opacity: 0.65,
                            transformOrigin: '180px 140px'
                        }, {
                            scale: 1.25,
                            opacity: 0,
                            duration: 2.2,
                            repeat: -1,
                            ease: 'power1.out',
                            scrollTrigger: {
                                trigger: section,
                                start: 'top bottom',
                                end: 'bottom top',
                                toggleActions: 'play pause resume pause'
                            }
                        });
                    }
                }
            }["PlayNearbySection.useEffect"]);
            return ({
                "PlayNearbySection.useEffect": ()=>mm.revert()
            })["PlayNearbySection.useEffect"];
        }
    }["PlayNearbySection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "play-nearby",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "nearby-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].grid),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].visualCol,
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stageCard,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                ref: svgRef,
                                viewBox: "0 0 360 280",
                                fill: "none",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].meshSvg,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        "data-pulse-ring": true,
                                        cx: "180",
                                        cy: "140",
                                        r: "82",
                                        stroke: "#DFFF47",
                                        strokeWidth: "1.5"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                        lineNumber: 97,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "180",
                                        cy: "140",
                                        r: "112",
                                        stroke: "rgba(244,240,230,0.16)",
                                        strokeWidth: "1.5",
                                        strokeDasharray: "6 6"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                        lineNumber: 105,
                                        columnNumber: 15
                                    }, this),
                                    PEER_NODES.map((peer)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            "data-peer-link": true,
                                            x1: "180",
                                            y1: "140",
                                            x2: peer.cx,
                                            y2: peer.cy,
                                            stroke: "#DFFF47",
                                            strokeOpacity: "0.65",
                                            strokeWidth: "2",
                                            strokeDasharray: "4 4"
                                        }, "link-".concat(peer.id), false, {
                                            fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                            lineNumber: 115,
                                            columnNumber: 17
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: "148",
                                        y: "96",
                                        width: "64",
                                        height: "88",
                                        rx: "16",
                                        fill: "#17171D",
                                        stroke: "#DFFF47",
                                        strokeWidth: "2.5"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                        lineNumber: 130,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                        x: "180",
                                        y: "144",
                                        textAnchor: "middle",
                                        fill: "#F4F0E6",
                                        fontSize: "11",
                                        fontWeight: "700",
                                        fontFamily: "monospace",
                                        children: "HOST"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                        lineNumber: 140,
                                        columnNumber: 15
                                    }, this),
                                    PEER_NODES.map((peer)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                            "data-peer-node": true,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                    cx: peer.cx,
                                                    cy: peer.cy,
                                                    r: "22",
                                                    fill: peer.fill
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                                    lineNumber: 154,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                                    x: peer.cx,
                                                    y: peer.cy + 4,
                                                    textAnchor: "middle",
                                                    fill: peer.fill === '#7654E8' ? '#F4F0E6' : '#17171D',
                                                    fontSize: "11",
                                                    fontWeight: "700",
                                                    fontFamily: "monospace",
                                                    children: peer.id
                                                }, void 0, false, {
                                                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                                    lineNumber: 155,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, peer.id, true, {
                                            fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                            lineNumber: 153,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: lobbyCardRef,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lobbyBar,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lobbyCode,
                                        children: "NEARBY #GA24 · 4/4 READY"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].lobbyStatus,
                                        children: "P2P CONNECTED"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                        lineNumber: 172,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                    lineNumber: 94,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Reveal"], {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].copyCol,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].eyebrowPill,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__WifiOff$3e$__["WifiOff"], {
                                    size: 14,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                    lineNumber: 179,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "ANDROID PLAY NEARBY · BLUETOOTH + WI-FI P2P"
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                            lineNumber: 178,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "nearby-title",
                            className: "ga-section-title",
                            children: "SAME ROOM. NO SIGNAL NEEDED."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                            lineNumber: 182,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].body,
                            children: "On flights, trains, or dead zones, an Android host opens a nearby lobby and nearby Android players connect device-to-device over Google Nearby Connections—zero router, zero mobile data required for Word Imposter and Housie 90."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                            lineNumber: 185,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$PlayNearbySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].platformNote,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bluetooth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bluetooth$3e$__["Bluetooth"], {
                                    size: 16,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                    lineNumber: 192,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Available in the Android app. On iPhone & Web browsers, everyone joins together via Online Rooms."
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                                    lineNumber: 193,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                            lineNumber: 191,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
                    lineNumber: 177,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
            lineNumber: 93,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/PlayNearbySection.tsx",
        lineNumber: 87,
        columnNumber: 5
    }, this);
}
_s(PlayNearbySection, "FQgDmrnTXjXpXi7ByXecyrn4xZg=");
_c = PlayNearbySection;
var _c;
__turbopack_context__.k.register(_c, "PlayNearbySection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/KineticTypographySection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "bands": "KineticTypographySection-module__MzWJ4a__bands",
  "floatingChip": "KineticTypographySection-module__MzWJ4a__floatingChip",
  "floatingChipWrap": "KineticTypographySection-module__MzWJ4a__floatingChipWrap",
  "section": "KineticTypographySection-module__MzWJ4a__section",
});
}),
"[project]/website/src/components/sections/KineticTypographySection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KineticTypographySection",
    ()=>KineticTypographySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ParallaxLayer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/ParallaxLayer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/primitives/ScrollTextBand.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$KineticTypographySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/KineticTypographySection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function KineticTypographySection() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$KineticTypographySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-label": "Play together energy",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "sr-only",
                children: "Laugh, guess, bluff, mark, connect, chaos, and play again with GameAlong."
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$KineticTypographySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].bands,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTextBand"], {
                        words: [
                            'LAUGH',
                            'GUESS',
                            'BLUFF',
                            'AGAIN'
                        ],
                        direction: "left",
                        variant: "solid",
                        accentWord: "BLUFF",
                        distancePercent: 18
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ScrollTextBand$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTextBand"], {
                        words: [
                            'MARK',
                            'CONNECT',
                            'CHAOS',
                            'GUESS'
                        ],
                        direction: "right",
                        variant: "outline",
                        accentWord: "CHAOS",
                        tiltDeg: -1.5,
                        distancePercent: 20
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$primitives$2f$ParallaxLayer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ParallaxLayer"], {
                depth: "foreground",
                yDistance: -64,
                rotateDeg: 12,
                triggerRef: sectionRef,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$KineticTypographySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].floatingChipWrap,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$KineticTypographySection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].floatingChip,
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "ONE MORE ROUND"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
                        lineNumber: 48,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/website/src/components/sections/KineticTypographySection.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_s(KineticTypographySection, "OElGdF/BJY7Zok+h4VfeqRy4y3Y=");
_c = KineticTypographySection;
var _c;
__turbopack_context__.k.register(_c, "KineticTypographySection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/HowItWorksSection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "header": "HowItWorksSection-module__KCFO7a__header",
  "section": "HowItWorksSection-module__KCFO7a__section",
  "stepCard": "HowItWorksSection-module__KCFO7a__stepCard",
  "stepCopy": "HowItWorksSection-module__KCFO7a__stepCopy",
  "stepDetail": "HowItWorksSection-module__KCFO7a__stepDetail",
  "stepNum": "HowItWorksSection-module__KCFO7a__stepNum",
  "stepTitle": "HowItWorksSection-module__KCFO7a__stepTitle",
  "stepsGrid": "HowItWorksSection-module__KCFO7a__stepsGrid",
  "trackBg": "HowItWorksSection-module__KCFO7a__trackBg",
  "trackFill": "HowItWorksSection-module__KCFO7a__trackFill",
  "trackLineWrap": "HowItWorksSection-module__KCFO7a__trackLineWrap",
});
}),
"[project]/website/src/components/sections/HowItWorksSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HowItWorksSection",
    ()=>HowItWorksSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/data/games.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/HowItWorksSection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function HowItWorksSection() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressLineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const panelsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HowItWorksSection.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "HowItWorksSection.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    if (progressLineRef.current) {
                        gsap.fromTo(progressLineRef.current, {
                            scaleX: 0
                        }, {
                            scaleX: 1,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: section,
                                start: 'top 65%',
                                end: 'bottom 65%',
                                scrub: true
                            }
                        });
                    }
                    const panels = panelsRef.current.filter(Boolean);
                    gsap.from(panels, {
                        y: 28,
                        opacity: 0,
                        duration: 0.6,
                        stagger: 0.12,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 72%',
                            toggleActions: 'play none none none'
                        }
                    });
                }
            }["HowItWorksSection.useEffect"]);
            return ({
                "HowItWorksSection.useEffect": ()=>mm.revert()
            })["HowItWorksSection.useEffect"];
        }
    }["HowItWorksSection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "how-it-works",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "how-title",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "ga-container",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ga-micro-label",
                            children: "ZERO SIGN-UP · INSTANT PLAY"
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "how-title",
                            className: "ga-section-title",
                            children: "EASY TO START. HARD TO STOP."
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                            lineNumber: 77,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].trackLineWrap,
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].trackBg
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: progressLineRef,
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].trackFill
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepsGrid,
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$games$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HOW_IT_WORKS_STEPS"].map((step, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            ref: (el)=>{
                                panelsRef.current[i] = el;
                            },
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepCard,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepNum,
                                    children: step.number
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                                    lineNumber: 96,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepTitle,
                                    children: step.title
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepCopy,
                                    children: step.copy
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$HowItWorksSection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stepDetail,
                                    children: step.detail
                                }, void 0, false, {
                                    fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                                    lineNumber: 99,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, step.number, true, {
                            fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                            lineNumber: 89,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
                    lineNumber: 87,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
            lineNumber: 74,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/website/src/components/sections/HowItWorksSection.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_s(HowItWorksSection, "Wlb2YntsCMuIIUIMUZ66RS43gEM=");
_c = HowItWorksSection;
var _c;
__turbopack_context__.k.register(_c, "HowItWorksSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/website/src/components/sections/FinalCTASection.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "coralEdge": "FinalCTASection-module__KiW14G__coralEdge",
  "ctaGroup": "FinalCTASection-module__KiW14G__ctaGroup",
  "headline": "FinalCTASection-module__KiW14G__headline",
  "inner": "FinalCTASection-module__KiW14G__inner",
  "logoBadge": "FinalCTASection-module__KiW14G__logoBadge",
  "mainCta": "FinalCTASection-module__KiW14G__mainCta",
  "section": "FinalCTASection-module__KiW14G__section",
  "subcopy": "FinalCTASection-module__KiW14G__subcopy",
  "violetEdge": "FinalCTASection-module__KiW14G__violetEdge",
});
}),
"[project]/website/src/components/sections/FinalCTASection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FinalCTASection",
    ()=>FinalCTASection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/website/src/motion/gsap.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/motion/profiles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$releases$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/website/src/data/releases.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$art$2f$BrandLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/components/art/BrandLogo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/website/src/components/ui/IosInstallModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/website/src/components/sections/FinalCTASection.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
function FinalCTASection() {
    _s();
    const [iosModalOpen, setIosModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const logoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const violetShapeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const coralShapeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FinalCTASection.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            const gsap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$gsap$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ensureGsapRegistered"])();
            const mm = gsap.matchMedia();
            mm.add({
                desktop: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].desktop,
                tablet: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].tablet,
                mobile: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].mobile,
                reduced: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$motion$2f$profiles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOTION_QUERIES"].reduced
            }, {
                "FinalCTASection.useEffect": (context)=>{
                    const cond = context.conditions;
                    if (!cond || cond.reduced) return;
                    gsap.from(logoRef.current, {
                        scale: 0.88,
                        y: 18,
                        opacity: 0,
                        duration: 0.55,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 75%',
                            toggleActions: 'play none none none'
                        }
                    });
                    gsap.to(violetShapeRef.current, {
                        x: 24,
                        y: -18,
                        rotate: 12,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                    gsap.to(coralShapeRef.current, {
                        x: -24,
                        y: 20,
                        rotate: -10,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true
                        }
                    });
                }
            }["FinalCTASection.useEffect"]);
            return ({
                "FinalCTASection.useEffect": ()=>mm.revert()
            })["FinalCTASection.useEffect"];
        }
    }["FinalCTASection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "download",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].section,
        "aria-labelledby": "final-cta-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: violetShapeRef,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].violetEdge,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: coralShapeRef,
                className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].coralEdge,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ga-container ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].inner),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: logoRef,
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].logoBadge,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$art$2f$BrandLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandLogo"], {
                            size: 54,
                            showWordmark: false
                        }, void 0, false, {
                            fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                            lineNumber: 92,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "final-cta-title",
                        className: "ga-display ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].headline),
                        children: "YOUR GROUP. YOUR RULES. YOUR GAME."
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subcopy,
                        children: "Open the live Web App right away on iPhone, Android, or desktop—add it to your Home Screen for instant full-screen launches."
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].ctaGroup,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$releases$2e$json__$28$json$29$__["default"].latest.apkUrl,
                                download: "GameAlong-v".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$data$2f$releases$2e$json__$28$json$29$__["default"].latest.version, ".apk"),
                                className: "ga-btn-primary ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].mainCta),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                        size: 20,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                                        lineNumber: 110,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Download for Android"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                                        lineNumber: 111,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setIosModalOpen(true),
                                className: "ga-btn-secondary ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$sections$2f$FinalCTASection$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].mainCta),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                                        size: 20,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                                        lineNumber: 118,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Download for iOS"
                                    }, void 0, false, {
                                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                                lineNumber: 113,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                        lineNumber: 104,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/download",
                        className: "ga-micro-label",
                        style: {
                            textDecoration: 'underline',
                            textUnderlineOffset: '4px'
                        },
                        children: "View version history, checksums & release notes →"
                    }, void 0, false, {
                        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$website$2f$src$2f$components$2f$ui$2f$IosInstallModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IosInstallModal"], {
                open: iosModalOpen,
                onClose: ()=>setIosModalOpen(false)
            }, void 0, false, {
                fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/website/src/components/sections/FinalCTASection.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s(FinalCTASection, "f5tD0hJyK4froP1vKuM4d0/sTKM=");
_c = FinalCTASection;
var _c;
__turbopack_context__.k.register(_c, "FinalCTASection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=website_src_3b477f5c._.js.map