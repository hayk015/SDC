module.exports = [
(()=>{"use strict";return[
"[project]/src/components/layout/Footer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavigationContext.tsx [app-ssr] (ecmascript)");
"use client";
;
;
const sdcLogo = '/images/logo.png';
const FOOTER_LINKS = [
    {
        label: 'About',
        page: 'about'
    },
    {
        label: 'Events',
        page: 'events'
    },
    {
        label: 'Team',
        page: 'team'
    },
    {
        label: 'Blog',
        page: 'blog'
    },
    {
        label: 'Contact',
        page: 'contact'
    },
    {
        label: 'FAQ',
        page: 'about',
        anchor: '#faq'
    }
];
function Footer() {
    const { navigate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useNavigation"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "relative w-full overflow-hidden rounded-b-[20px] bg-sky border-t-2 border-ink",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid gap-8 px-6 py-12 md:px-10 lg:grid-cols-[1fr_auto] lg:items-end",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Footer",
                    className: "grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-4 lg:grid-cols-2",
                    children: FOOTER_LINKS.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>navigate(l.page, l.anchor),
                            className: "w-fit text-left text-sm font-extrabold uppercase tracking-[0.14em] text-peri transition-opacity hover:opacity-70",
                            children: l.label
                        }, l.label, false, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Footer.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>navigate('about'),
                            className: "group flex items-center gap-3 text-left focus:outline-none",
                            "aria-label": "SDC CIT About",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-white p-1.5 shadow-[3px_3px_0_#000] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0_#000]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: sdcLogo,
                                        alt: "SDC CIT Logo",
                                        className: "h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Footer.tsx",
                                        lineNumber: 47,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 46,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "pixel text-xl text-ink md:text-2xl leading-none",
                                            children: [
                                                "SDC",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-peri",
                                                    children: "*"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 20
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "pixel text-[8px] md:text-[9px] text-inkSoft tracking-widest mt-1",
                                            children: "STUDENT DEVELOPERS CELL"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 57,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 text-xs font-medium leading-relaxed text-inkSoft md:text-[13px]",
                            children: "Student Developers Cell, Coimbatore Institute of Technology. Speed coding events, open-source projects, workshops, and community every Friday."
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-[11px] font-bold text-inkSoft/80",
                            children: "2026 SDC CIT © All rights reserved."
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Footer.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/Footer.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/Footer.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/layout/Header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavigationContext.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const sdcLogo = '/images/logo.png';
const NAV_ITEMS = [
    {
        label: 'About',
        page: 'about'
    },
    {
        label: 'Events',
        page: 'events'
    },
    {
        label: 'Team',
        page: 'team'
    },
    {
        label: 'Blog',
        page: 'blog'
    },
    {
        label: 'Contact',
        page: 'contact'
    }
];
function Header() {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { currentPage, navigate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useNavigation"])();
    const close = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>setOpen(false), []);
    const handleNavClick = (item)=>{
        navigate(item.page, item.anchor);
        close();
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return ()=>{
            document.body.style.overflow = '';
        };
    }, [
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 bg-cream",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-4 border-b-2 border-ink px-4 py-3.5 sm:px-6 md:px-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>navigate('about'),
                        className: "group flex items-center gap-2.5 text-left focus:outline-none",
                        "aria-label": "SDC CIT About",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative flex h-8 w-8 md:h-9 md:w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-white p-1 shadow-[2px_2px_0_#000] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0_#000]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: sdcLogo,
                                    alt: "SDC CIT Logo",
                                    className: "h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 55,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 54,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pixel text-[13px] md:text-[14px] leading-none font-bold tracking-tight text-ink",
                                        children: [
                                            "SDC",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-peri",
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 63,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 62,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pixel text-[7.5px] text-inkSoft tracking-widest uppercase mt-0.5",
                                        children: "CIT CELL"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flex items-center gap-3 lg:gap-5",
                        "aria-label": "Primary",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden items-center gap-4 lg:gap-6 md:flex",
                                children: NAV_ITEMS.map((item)=>{
                                    const isActive = item.page === currentPage && (!item.anchor || item.page !== 'home');
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>handleNavClick(item),
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('text-xs font-bold uppercase tracking-[0.08em] transition-colors', isActive ? 'text-ink underline underline-offset-4 decoration-cyan decoration-2' : 'text-inkSoft hover:text-peri'),
                                        children: item.label
                                    }, item.label, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 77,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>navigate('events'),
                                className: "hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-500 hover:border-slate-300 hover:bg-slate-100 transition lg:flex",
                                title: "Search events and projects",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-400",
                                        children: "Quick search"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                        className: "rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-600 shadow-sm",
                                        children: "⌘K"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 100,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "primary",
                                size: "sm",
                                onClick: ()=>navigate('home', '#join'),
                                className: "shadow-[2px_2px_0_#000] font-black uppercase text-xs tracking-wider px-3.5 py-1.5",
                                children: "Join SDC"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setOpen((prev)=>!prev),
                                className: "flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-cream p-1 transition-transform active:scale-90 md:hidden",
                                "aria-label": open ? 'Close navigation menu' : 'Open navigation menu',
                                "aria-expanded": open,
                                children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 22,
                                    strokeWidth: 2.5
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 121,
                                    columnNumber: 21
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                    size: 22,
                                    strokeWidth: 2.5
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 121,
                                    columnNumber: 57
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('menu-overlay fixed inset-x-0 top-[73px] bottom-0 z-30 flex flex-col items-center justify-center gap-5 transition-all duration-300 md:hidden', open ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center gap-2 mb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-ink bg-white p-2 shadow-hard",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: sdcLogo,
                                    alt: "SDC CIT",
                                    className: "h-full w-full object-contain"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 135,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pixel text-sm text-ink font-bold",
                                children: "SDC CIT"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    NAV_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>handleNavClick(item),
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('font-display text-2xl font-black uppercase tracking-tight transition-colors', item.page === currentPage ? 'text-peri' : 'hover:text-peri'),
                            children: item.label
                        }, item.label, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "primary",
                            size: "lg",
                            onClick: ()=>{
                                navigate('home', '#join');
                                close();
                            },
                            children: "Join Now"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui/Button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const base = 'inline-flex items-center justify-center gap-2 font-extrabold uppercase tracking-[0.12em] transition-all duration-150 ease-out select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';
const sizes = {
    sm: 'h-9 px-5 text-[11px]',
    md: 'h-11 px-7 text-sm',
    lg: 'h-16 px-10 text-base'
};
const variants = {
    primary: 'bg-lime text-ink rounded-full border-2 border-ink hover:-translate-y-0.5 active:translate-y-0 active:scale-95',
    secondary: 'bg-pink text-ink rounded-full border-2 border-ink hover:-translate-y-0.5 active:translate-y-0 active:scale-95',
    ghost: 'bg-transparent text-ink rounded-full border-2 border-ink hover:bg-ink hover:text-lime active:scale-95'
};
function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }) {
    const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
    if ('href' in rest && rest.href) {
        const { href, ...anchor } = rest;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: href,
            className: cls,
            ...anchor,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Button.tsx",
            lineNumber: 46,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: cls,
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/ui/PageIntroSplash.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PageIntroSplash",
    ()=>PageIntroSplash,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rocket$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Rocket$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rocket.mjs [app-ssr] (ecmascript) <export default as Rocket>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$StudentDeveloperCellHero$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/StudentDeveloperCellHero.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const sdcLogo = '/images/logo.png';
const flowRibbon = '/images/sdc-3d-flow-ribbon.png';
;
function PageIntroSplash() {
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [fading, setFading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [animState, setAnimState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('INTRO');
    // Auto-dismiss intro shortly after text forms (~4.8s)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const autoDismissTimer = setTimeout(()=>{
            setFading(true);
            const hideTimer = setTimeout(()=>{
                setVisible(false);
            }, 650);
            return ()=>clearTimeout(hideTimer);
        }, 8500);
        return ()=>clearTimeout(autoDismissTimer);
    }, []);
    const handleSkip = ()=>{
        setFading(true);
        setTimeout(()=>{
            setVisible(false);
        }, 400);
    };
    if (!visible) return null;
    const isFormed = animState === 'TEXT_IDLE' || animState === 'TEXT_GATHER';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('fixed inset-0 z-[9999] flex flex-col items-center justify-between select-none overflow-hidden transition-opacity duration-700', 'bg-[#FAF9F6]', fading ? 'opacity-0 pointer-events-none' : 'opacity-100'),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0 z-0 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 opacity-[0.25]",
                        style: {
                            backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
                            backgroundSize: '32px 32px'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-1/4 -left-20 h-[500px] w-[500px] rounded-full bg-cyan/15 blur-[120px]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-10 right-0 h-[450px] w-[450px] rounded-full bg-pink/15 blur-[100px]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -right-12 top-1/3 -translate-y-1/2 w-[480px] lg:w-[620px] h-[400px] lg:h-[500px] opacity-60 select-none animate-float",
                        style: {
                            animationDuration: '14s'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: flowRibbon,
                            alt: "",
                            className: "w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(111,33,173,0.18)]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "relative z-20 w-full px-6 py-4 flex items-center justify-between border-b-2 border-ink/10 backdrop-blur-md bg-white/70 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-white shadow-hard",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: sdcLogo,
                                    alt: "SDC",
                                    className: "h-6 w-6 object-contain"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[10px] font-black uppercase tracking-widest text-ink",
                                                children: "SDC CIT // SYSTEM LAUNCH"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                                lineNumber: 82,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-2 w-2 rounded-full bg-lime border border-ink animate-pulse inline-block shadow-[0_0_8px_#CFFF5E]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                                lineNumber: 85,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                        lineNumber: 81,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-[9px] text-inkSoft tracking-wider",
                                        children: "COIMBATORE INSTITUTE OF TECHNOLOGY"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                        lineNumber: 87,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleSkip,
                        className: "group flex items-center gap-2 rounded-full border-2 border-ink bg-lime px-4 py-1.5 font-display text-[11px] font-black uppercase text-ink transition-transform hover:-translate-y-0.5 active:scale-95 shadow-hard",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Skip Intro"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                size: 13,
                                className: "group-hover:translate-x-0.5 transition-transform"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 w-full max-w-[1400px] px-3 sm:px-6 my-auto flex flex-col items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative w-full h-[440px] sm:h-[520px] md:h-[560px] lg:h-[600px] max-h-[calc(100vh-170px)] rounded-3xl border-3 border-ink overflow-hidden shadow-[10px_10px_0_#0A091A] bg-white",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$StudentDeveloperCellHero$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StudentDeveloperCellHero"], {
                            height: "100%",
                            theme: "light",
                            replayable: true,
                            onStateChange: setAnimState
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        animState === 'ROCKET_LAUNCH' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full border-2 border-ink bg-white/95 backdrop-blur-md px-4 py-1.5 shadow-hard animate-pulse",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rocket$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Rocket$3e$__["Rocket"], {
                                    size: 13,
                                    className: "text-[#0099FF] animate-bounce"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                    lineNumber: 117,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[10px] font-black text-ink tracking-widest uppercase",
                                    children: "IGNITING THRUSTERS • LAUNCHING INTO 3D ORBIT"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                    lineNumber: 118,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                            lineNumber: 116,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('relative z-20 w-full px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-2 border-ink/10 backdrop-blur-md bg-white/80 transition-all duration-700', isFormed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-center sm:justify-start gap-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-lime px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-ink shadow-[2px_2px_0_#000]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        size: 11
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    "★ 2025–26 BEST CLUB CIT"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[11px] font-bold text-ink",
                                children: "From Restlessness To A System • Est. 2026"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleSkip,
                        className: "group flex items-center gap-2.5 rounded-full border-2 border-ink bg-lime px-6 py-2.5 font-display text-xs md:text-sm font-black uppercase text-ink transition-transform hover:-translate-y-0.5 active:scale-95 shadow-hard",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rocket$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Rocket$3e$__["Rocket"], {
                                size: 15,
                                className: "group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Enter Website"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                size: 14,
                                className: "group-hover:translate-x-1 transition-transform"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/PageIntroSplash.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = PageIntroSplash;
}),
"[project]/src/components/ui/StudentDeveloperCellHero.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudentDeveloperCellHero",
    ()=>StudentDeveloperCellHero,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const neonRocketImg = '/images/neon-launch-rocket.png';
// Color palette inspired by "Student Developer Cell_ Neon Launch.png"
// Calibrated for high contrast & vibrance on pure WHITE backgrounds
function getGradientColor(ratio) {
    if (ratio < 0.33) {
        // "Student" -> Electric Cyan to Bright Aqua
        return {
            base: ratio < 0.16 ? '#0099D6' : '#00AEEF',
            highlight: '#00E5FF'
        };
    } else if (ratio < 0.68) {
        // "Developer" -> Cobalt Blue to Cosmic Royal Violet
        const subRatio = (ratio - 0.33) / 0.35;
        if (subRatio < 0.5) {
            return {
                base: '#2563EB',
                highlight: '#60A5FA'
            };
        } else {
            return {
                base: '#6D28D9',
                highlight: '#A78BFA'
            };
        }
    } else {
        // "Cell" -> Vibrant Purple to Hot Neon Fuchsia/Magenta
        const subRatio = (ratio - 0.68) / 0.32;
        if (subRatio < 0.5) {
            return {
                base: '#9333EA',
                highlight: '#C084FC'
            };
        } else {
            return {
                base: '#C026D3',
                highlight: '#F472B6'
            };
        }
    }
}
function StudentDeveloperCellHero({ className = '', height = 360, onComplete, onStateChange, replayable = true, autoDismissAfterMs }) {
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [replayKey, setReplayKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const handleReplay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setReplayKey((k)=>k + 1);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const rocketImg = new Image();
        rocketImg.src = neonRocketImg;
        let rocketLoaded = false;
        rocketImg.onload = ()=>{
            rocketLoaded = true;
        };
        let width = 0;
        let heightPx = 0;
        let animationId;
        const mouse = {
            x: -1000,
            y: -1000
        };
        let particles = [];
        let targets = [];
        const rocketTrailHistory = [];
        const startTime = performance.now();
        let lastNotifiedPhase = '';
        function resize() {
            if (!canvas || !ctx) return;
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            heightPx = rect.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = heightPx * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            createTextTargets();
        }
        function createTextTargets() {
            const textCanvas = document.createElement('canvas');
            const textCtx = textCanvas.getContext('2d', {
                willReadFrequently: true
            });
            if (!textCtx) return;
            textCanvas.width = width;
            textCanvas.height = heightPx;
            // Font size calibrated for "Student Developer Cell"
            let fontSize = Math.min(width * 0.08, Math.min(heightPx * 0.22, 112));
            if (width < 768) fontSize = Math.min(width * 0.082, 58);
            if (width < 480) fontSize = Math.min(width * 0.088, 38);
            textCtx.clearRect(0, 0, width, heightPx);
            textCtx.fillStyle = '#000000';
            textCtx.textAlign = 'center';
            textCtx.textBaseline = 'middle';
            textCtx.font = `800 ${fontSize}px "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
            let lines = [
                'Student Developer Cell'
            ];
            if (textCtx.measureText('Student Developer Cell').width > width * 0.88) {
                lines = [
                    'Student Developer',
                    'Cell'
                ];
            }
            const lineHeight = fontSize * 1.08;
            const startY = heightPx * 0.58 - (lines.length - 1) * lineHeight / 2;
            lines.forEach((line, index)=>{
                textCtx.fillText(line, width / 2, startY + index * lineHeight);
            });
            const image = textCtx.getImageData(0, 0, width, heightPx);
            targets = [];
            // Dense sampling for solid, legible text formation
            const gap = width < 600 ? 3 : 2;
            let minX = width;
            let maxX = 0;
            for(let y = 0; y < heightPx; y += gap){
                for(let x = 0; x < width; x += gap){
                    const index = (y * width + x) * 4;
                    if (image.data[index + 3] > 90) {
                        targets.push({
                            x,
                            y,
                            ratioX: 0
                        });
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                    }
                }
            }
            // Compute horizontal ratio for cyan -> indigo -> magenta gradient
            const spanX = Math.max(1, maxX - minX);
            targets.forEach((t)=>{
                t.ratioX = Math.max(0, Math.min(1, (t.x - minX) / spanX));
            });
            // Shuffle targets for random distribution instead of cutting off the bottom right
            for(let i = targets.length - 1; i > 0; i--){
                const j = Math.floor(Math.random() * (i + 1));
                [targets[i], targets[j]] = [
                    targets[j],
                    targets[i]
                ];
            }
            particles = [];
            const particleCount = targets.length // Use all generated targets so the image is perfectly formed!
            ;
            for(let i = 0; i < particleCount; i++){
                const target = targets[i];
                const colors = getGradientColor(target.ratioX);
                const isDiamond = Math.random() < 0.04 // 4% bright diamond glints
                ;
                // Initial scatter starts from rocket trajectory path
                const initAngle = Math.random() * Math.PI * 2;
                const initDist = 40 + Math.random() * 180;
                particles.push({
                    x: width / 2 + Math.cos(initAngle) * initDist,
                    y: heightPx * 0.55 + Math.sin(initAngle) * initDist,
                    tx: target.x,
                    ty: target.y,
                    vx: (Math.random() - 0.5) * 4,
                    vy: (Math.random() - 0.5) * 4,
                    size: isDiamond ? 1.8 + Math.random() * 1.6 : 0.9 + Math.random() * 1.5,
                    baseColor: colors.base,
                    highlightColor: colors.highlight,
                    isDiamond,
                    phase: Math.random() * Math.PI * 2,
                    shimmerSpeed: 0.003 + Math.random() * 0.005
                });
            }
        }
        // Rocket curved trajectory landing precisely at apex
        function rocketPosition(progress) {
            const startX = width / 2;
            const startY = heightPx * 0.94;
            const targetY = heightPx * 0.15;
            // S-curve organic path matching reference image that smoothly aligns at apex
            const curve = Math.sin(progress * Math.PI * 2) * (width * 0.045) * (1 - progress * 0.4);
            const x = startX + curve;
            const y = startY - progress * (startY - targetY);
            return {
                x,
                y
            };
        }
        // Outer framing glass ribbons (as seen looping in the reference image)
        function drawFramingGlassRibbons(time) {
            if (!ctx) return;
            ctx.save();
            // Top-Left flowing ribbon loop
            const gradTL = ctx.createLinearGradient(0, 0, width * 0.35, heightPx * 0.35);
            gradTL.addColorStop(0, 'rgba(0, 207, 232, 0.45)');
            gradTL.addColorStop(0.5, 'rgba(117, 97, 245, 0.35)');
            gradTL.addColorStop(1, 'rgba(217, 70, 239, 0.3)');
            ctx.strokeStyle = gradTL;
            ctx.lineWidth = 14;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-20, heightPx * 0.15 + Math.sin(time * 0.001) * 10);
            ctx.bezierCurveTo(width * 0.08, -10 + Math.cos(time * 0.0012) * 8, width * 0.22, heightPx * 0.25 + Math.sin(time * 0.0009) * 12, width * 0.12, heightPx * 0.38);
            ctx.stroke();
            // Bottom-Right flowing ribbon loop
            const gradBR = ctx.createLinearGradient(width * 0.65, heightPx * 0.65, width, heightPx);
            gradBR.addColorStop(0, 'rgba(0, 207, 232, 0.3)');
            gradBR.addColorStop(0.5, 'rgba(124, 77, 255, 0.4)');
            gradBR.addColorStop(1, 'rgba(217, 70, 239, 0.45)');
            ctx.strokeStyle = gradBR;
            ctx.lineWidth = 16;
            ctx.beginPath();
            ctx.moveTo(width * 0.85, heightPx * 0.62 + Math.sin(time * 0.0011) * 8);
            ctx.bezierCurveTo(width * 0.92, heightPx * 0.78, width + 10, heightPx * 0.85 + Math.cos(time * 0.001) * 10, width * 0.82, heightPx + 15);
            ctx.stroke();
            ctx.restore();
        }
        // 3D Twisted Multi-Strand Rocket Exhaust Ribbon (Directly matching reference image)
        function drawTwistedRocketTrail(time, progress) {
            if (!ctx || rocketTrailHistory.length < 2) return;
            ctx.save();
            // Multi-strand luminous lines twisting together
            const strandColors = [
                {
                    stroke: '#00CFE8',
                    glow: 'rgba(0,207,232,0.6)',
                    width: 4
                },
                {
                    stroke: '#25B9F2',
                    glow: 'rgba(37,185,242,0.5)',
                    width: 3.5
                },
                {
                    stroke: '#7561F5',
                    glow: 'rgba(117,97,245,0.6)',
                    width: 4
                },
                {
                    stroke: '#D946EF',
                    glow: 'rgba(217,70,239,0.7)',
                    width: 3.5
                }
            ];
            strandColors.forEach((strand, sIdx)=>{
                ctx.save();
                ctx.strokeStyle = strand.stroke;
                ctx.lineWidth = strand.width;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.shadowColor = strand.glow;
                ctx.shadowBlur = 10;
                ctx.globalAlpha = Math.min(1, 0.3 + progress * 0.7);
                ctx.beginPath();
                for(let i = 0; i < rocketTrailHistory.length; i++){
                    const pt = rocketTrailHistory[i];
                    const phaseOffset = sIdx * (Math.PI / 2);
                    const twist = Math.sin(i * 0.18 + time * 0.006 + phaseOffset) * (8 + (1 - i / rocketTrailHistory.length) * 16);
                    const px = pt.x + twist;
                    const py = pt.y;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.stroke();
                ctx.restore();
            });
            ctx.restore();
        }
        // Exact Neon Launch Rocket (Matching mockup from Student Developer Cell_ Neon Launch.png)
        function drawRocket(x, y, opacity) {
            if (!ctx) return;
            ctx.save();
            ctx.translate(x, y);
            ctx.globalAlpha = opacity;
            if (rocketLoaded) {
                // High-fidelity glowing neon rocket scaled proportionally to expanded canvas
                const rocketScale = Math.max(1, Math.min(1.55, heightPx / 360));
                const rw = 48 * rocketScale;
                const rh = 64 * rocketScale;
                ctx.save();
                ctx.shadowColor = '#00D9FF';
                ctx.shadowBlur = 20 * rocketScale;
                ctx.drawImage(rocketImg, -rw / 2, -rh * 0.72, rw, rh);
                ctx.restore();
                // Energetic thruster flare & dynamic jet flame
                const thrusterGrad = ctx.createRadialGradient(0, 16 * rocketScale, 0, 0, 16 * rocketScale, 24 * rocketScale);
                thrusterGrad.addColorStop(0, '#FFFFFF');
                thrusterGrad.addColorStop(0.35, '#00E5FF');
                thrusterGrad.addColorStop(0.7, '#8B5CF6');
                thrusterGrad.addColorStop(1, 'rgba(217,70,239,0)');
                ctx.beginPath();
                ctx.arc(0, 16 * rocketScale, 24 * rocketScale, 0, Math.PI * 2);
                ctx.fillStyle = thrusterGrad;
                ctx.fill();
                ctx.restore();
                return;
            }
            // Outer neon aura
            ctx.shadowColor = '#00CFE8';
            ctx.shadowBlur = 18;
            // Sleek rocket fuselage gradient (White nose tip to Indigo & Fuchsia rear)
            const fuselageGrad = ctx.createLinearGradient(0, -28, 0, 20);
            fuselageGrad.addColorStop(0, '#FFFFFF');
            fuselageGrad.addColorStop(0.25, '#A8F6FF');
            fuselageGrad.addColorStop(0.65, '#6366F1');
            fuselageGrad.addColorStop(1, '#D946EF');
            // Main fuselage
            ctx.beginPath();
            ctx.moveTo(0, -28);
            ctx.bezierCurveTo(11, -15, 11, 8, 7, 18);
            ctx.lineTo(-7, 18);
            ctx.bezierCurveTo(-11, 8, -11, -15, 0, -28);
            ctx.closePath();
            ctx.fillStyle = fuselageGrad;
            ctx.fill();
            // Crisp chrome outline
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.8;
            ctx.stroke();
            // Cockpit Window (Glowing cyan orb)
            const windowGrad = ctx.createRadialGradient(-1, -6, 0, 0, -6, 6);
            windowGrad.addColorStop(0, '#FFFFFF');
            windowGrad.addColorStop(0.4, '#00D9FF');
            windowGrad.addColorStop(1, '#4F46E5');
            ctx.beginPath();
            ctx.arc(0, -6, 5, 0, Math.PI * 2);
            ctx.fillStyle = windowGrad;
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1;
            ctx.stroke();
            // Left aerodynamic fin
            ctx.beginPath();
            ctx.moveTo(-7, 6);
            ctx.lineTo(-17, 19);
            ctx.lineTo(-7, 16);
            ctx.closePath();
            ctx.fillStyle = '#6D28D9';
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.7)';
            ctx.lineWidth = 1;
            ctx.stroke();
            // Right aerodynamic fin
            ctx.beginPath();
            ctx.moveTo(7, 6);
            ctx.lineTo(17, 19);
            ctx.lineTo(7, 16);
            ctx.closePath();
            ctx.fillStyle = '#C026D3';
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.7)';
            ctx.lineWidth = 1;
            ctx.stroke();
            // Blazing Thruster Plume & Core Glow
            const thrusterGrad = ctx.createRadialGradient(0, 24, 0, 0, 24, 22);
            thrusterGrad.addColorStop(0, '#FFFFFF');
            thrusterGrad.addColorStop(0.3, '#00E5FF');
            thrusterGrad.addColorStop(0.65, '#8B5CF6');
            thrusterGrad.addColorStop(1, 'rgba(217,70,239,0)');
            ctx.beginPath();
            ctx.arc(0, 24, 22, 0, Math.PI * 2);
            ctx.fillStyle = thrusterGrad;
            ctx.fill();
            ctx.restore();
        }
        // Render individual crystalline sparkling particle with mouse repulsion
        function drawParticle(p, time) {
            if (!ctx) return;
            let x = p.x;
            let y = p.y;
            // Mouse repulsion
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 110) {
                const force = (1 - dist / 110) * 40;
                const angle = Math.atan2(dy, dx);
                x += Math.cos(angle) * force;
                y += Math.sin(angle) * force;
            }
            ctx.save();
            // Twinkle shimmer calculation
            const shimmer = Math.sin(time * p.shimmerSpeed + p.phase);
            const currentRadius = Math.max(0.6, p.size * (1 + 0.25 * shimmer));
            ctx.fillStyle = p.isDiamond ? '#FFFFFF' : p.baseColor;
            ctx.globalAlpha = p.isDiamond ? 0.95 : 0.85;
            if (p.isDiamond) {
                // Glow only for rare diamonds to maintain 60fps
                ctx.shadowColor = p.highlightColor;
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.arc(x, y, currentRadius, 0, Math.PI * 2);
                ctx.fill();
                // Diamond sparkle cross
                if (shimmer > 0.6) {
                    ctx.strokeStyle = '#FFFFFF';
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.moveTo(x - 3.5, y);
                    ctx.lineTo(x + 3.5, y);
                    ctx.moveTo(x, y - 3.5);
                    ctx.lineTo(x, y + 3.5);
                    ctx.stroke();
                }
            } else {
                // Ultra-fast render path for the thousands of base particles
                ctx.fillRect(x - currentRadius, y - currentRadius, currentRadius * 2, currentRadius * 2);
            }
            ctx.restore();
        }
        // Particle physics: scatter -> spring gather -> idle breathing
        function updateParticles(phase, progress, time) {
            particles.forEach((p)=>{
                let targetX = p.tx;
                let targetY = p.ty;
                // Scatter Phase
                if (phase === 'scatter') {
                    const centerX = width / 2;
                    const centerY = heightPx * 0.58;
                    const dx = p.tx - centerX;
                    const dy = p.ty - centerY;
                    const length = Math.sqrt(dx * dx + dy * dy) || 1;
                    const spread = progress * 140;
                    targetX += dx / length * spread;
                    targetY += dy / length * spread;
                }
                // Spring movement to target
                const dx = targetX - p.x;
                const dy = targetY - p.y;
                p.vx += dx * 0.014;
                p.vy += dy * 0.014;
                p.vx *= 0.86;
                p.vy *= 0.86;
                p.x += p.vx;
                p.y += p.vy;
                // Subtle organic idle breathing once assembled
                if (phase === 'idle') {
                    p.x += Math.sin(time * 0.0012 + p.phase) * 0.18;
                    p.y += Math.cos(time * 0.0015 + p.phase) * 0.15;
                }
            });
        }
        function animate(time) {
            if (!ctx) return;
            // Pure clean white background as requested
            ctx.clearRect(0, 0, width, heightPx);
            const elapsed = time - startTime;
            // Timeline Sequence
            let phase;
            let progress;
            if (elapsed < 1800) {
                phase = 'rocket';
                progress = elapsed / 1800;
            } else if (elapsed < 2800) {
                phase = 'scatter';
                progress = (elapsed - 1800) / 1000;
            } else if (elapsed < 5300) {
                phase = 'gather';
                progress = (elapsed - 2800) / 2500;
            } else {
                phase = 'idle';
                progress = 1;
            }
            // Notify parent onStateChange
            if (phase !== lastNotifiedPhase && onStateChange) {
                lastNotifiedPhase = phase;
                if (phase === 'rocket') onStateChange('ROCKET_LAUNCH');
                else if (phase === 'scatter') onStateChange('RIBBON_SHATTER');
                else if (phase === 'gather') onStateChange('TEXT_GATHER');
                else if (phase === 'idle') onStateChange('TEXT_IDLE');
            }
            // 1. Draw outer framing glass ribbons during launch phase
            if (phase === 'rocket') {
                drawFramingGlassRibbons(time);
            }
            // 2. Rocket Launch Phase
            if (phase === 'rocket') {
                const eased = 1 - Math.pow(1 - progress, 3);
                const rocket = rocketPosition(eased);
                // Store trail point
                rocketTrailHistory.push({
                    x: rocket.x,
                    y: rocket.y + 24,
                    progress,
                    width: 8 + (1 - progress) * 12
                });
                if (rocketTrailHistory.length > 55) {
                    rocketTrailHistory.shift();
                }
                // Draw 3D twisted ribbon exhaust trail
                drawTwistedRocketTrail(time, progress);
                // Draw futuristic vector rocket
                drawRocket(rocket.x, rocket.y, 1);
                // Embers and stardust sparks behind rocket
                for(let i = 0; i < 14; i++){
                    const px = rocket.x + (Math.random() - 0.5) * 22;
                    const py = rocket.y + 28 + Math.random() * 55;
                    const colorList = [
                        '#00CFE8',
                        '#25B9F2',
                        '#7561F5',
                        '#D946EF',
                        '#FFFFFF'
                    ];
                    const sparkColor = colorList[Math.floor(Math.random() * colorList.length)];
                    ctx.save();
                    ctx.fillStyle = sparkColor;
                    ctx.shadowColor = sparkColor;
                    ctx.shadowBlur = 8;
                    ctx.globalAlpha = 0.4 + Math.random() * 0.5;
                    ctx.beginPath();
                    ctx.arc(px, py, 0.8 + Math.random() * 2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            }
            // 3. Render Master Artwork Removed - Only forming "Student Developer Cell" with particles
            // 4. Live Shimmering Diamond Particles & Interactive Stardust
            if (phase !== 'rocket') {
                updateParticles(phase, progress, time);
                particles.forEach((p)=>{
                    drawParticle(p, time);
                });
            }
            // Auto-dismiss or complete trigger
            if (autoDismissAfterMs && elapsed > autoDismissAfterMs) {
                onComplete?.();
                return;
            }
            animationId = requestAnimationFrame(animate);
        }
        function mouseMove(event) {
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        }
        // Initialize
        resize();
        document.fonts.ready.then(()=>{
            resize();
        });
        window.addEventListener('resize', resize);
        canvas.addEventListener('pointermove', mouseMove);
        animationId = requestAnimationFrame(animate);
        return ()=>{
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
            canvas.removeEventListener('pointermove', mouseMove);
        };
    }, [
        replayKey,
        onComplete,
        onStateChange,
        autoDismissAfterMs
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        style: {
            width: '100%',
            height: typeof height === 'number' ? `${height}px` : height,
            position: 'relative',
            overflow: 'hidden',
            background: '#FFFFFF'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                style: {
                    width: '100%',
                    height: '100%',
                    display: 'block'
                }
            }, void 0, false, {
                fileName: "[project]/src/components/ui/StudentDeveloperCellHero.tsx",
                lineNumber: 697,
                columnNumber: 7
            }, this),
            replayable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: handleReplay,
                className: "absolute bottom-3 right-3 z-20 flex items-center gap-1.5 rounded-full border border-ink/20 bg-white/90 px-3 py-1 text-[10px] font-mono font-bold text-ink backdrop-blur-md hover:bg-white hover:border-ink hover:scale-105 active:scale-95 transition-all shadow-sm",
                title: "Replay Rocket Animation",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px]",
                        children: "↺"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/StudentDeveloperCellHero.tsx",
                        lineNumber: 712,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Replay"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/StudentDeveloperCellHero.tsx",
                        lineNumber: 713,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/StudentDeveloperCellHero.tsx",
                lineNumber: 707,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/StudentDeveloperCellHero.tsx",
        lineNumber: 687,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = StudentDeveloperCellHero;
}),
"[project]/src/context/NavigationContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NavigationProvider",
    ()=>NavigationProvider,
    "useNavigation",
    ()=>useNavigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
"use client";
;
;
;
const NavigationContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function NavigationProvider({ children }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const currentPage = pathname.split('/')[1] || 'about';
    const activeEventSlug = pathname.startsWith('/events/') ? pathname.split('/')[2] : null;
    const navigate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((page, anchor)=>{
        const p = page === 'about' ? '/' : '/' + page;
        router.push(p + (anchor ? '#' + anchor.replace(/^#/, '') : ''));
    }, [
        router
    ]);
    const openEvent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((slug)=>{
        router.push('/events/' + slug);
    }, [
        router
    ]);
    const closeEvent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        router.push('/events');
    }, [
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(NavigationContext.Provider, {
        value: {
            currentPage,
            activeEventSlug,
            navigate,
            openEvent,
            closeEvent
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/NavigationContext.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
function useNavigation() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(NavigationContext);
    if (!context) throw new Error('useNavigation must be used within a NavigationProvider');
    return context;
}
}),
]})(),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ftaad_5wwi8r._.js.map