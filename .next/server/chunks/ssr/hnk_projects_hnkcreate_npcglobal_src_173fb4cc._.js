module.exports = [
"[project]/hnk/projects/hnkcreate/npcglobal/src/data/corrugated-plastic.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"products\":[{\"category\":\"단프라(Corrugated Plastic Sheet)\",\"items\":[{\"model\":\"A형박스\",\"specifications\":\"소, 중, 대, 의류, 이불\",\"material\":\"단프라\",\"features\":\"다양한 크기와 용도\",\"color\":\"청색, 녹색\",\"image_url\":\"/images/products/corrugated/corrugated-atype.jpg\"},{\"model\":\"A/B형박스\",\"specifications\":\"소, 중, 대\",\"material\":\"단프라\",\"features\":\"혼합형 박스\",\"color\":\"청색\",\"image_url\":\"/images/products/corrugated/corrugated-abtype.jpg\"},{\"model\":\"A/C형박스\",\"specifications\":\"소, 중, 대\",\"material\":\"단프라\",\"features\":\"혼합형 박스\",\"color\":\"청색\",\"image_url\":\"/images/products/corrugated/corrugated-actype.jpg\"},{\"model\":\"CT-Box(소)\",\"specifications\":\"500×300×260mm\",\"material\":\"단프라\",\"features\":\"소형 운송용 박스\",\"color\":\"청색\",\"image_url\":\"/images/products/corrugated/corrugated-ctbox-small.jpg\"},{\"model\":\"CT-Box(중)\",\"specifications\":\"600×420×370mm\",\"material\":\"단프라\",\"features\":\"중형 운송용 박스\",\"color\":\"청색\",\"image_url\":\"/images/products/corrugated/corrugated-ctbox-medium.jpg\"},{\"model\":\"CT-Box(대)\",\"specifications\":\"700×500×450mm\",\"material\":\"단프라\",\"features\":\"대형 운송용 박스\",\"color\":\"청색\",\"image_url\":\"/images/products/corrugated/corrugated-ctbox-large.jpg\"}]}]}"));}),
"[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CorrugatedSheetPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hnk/projects/hnkcreate/npcglobal/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hnk/projects/hnkcreate/npcglobal/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hnk/projects/hnkcreate/npcglobal/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hnk/projects/hnkcreate/npcglobal/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$src$2f$data$2f$corrugated$2d$plastic$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/hnk/projects/hnkcreate/npcglobal/src/data/corrugated-plastic.json (json)");
'use client';
;
;
;
;
;
function CorrugatedSheetPage() {
    const [selectedProduct, setSelectedProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const products = __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$src$2f$data$2f$corrugated$2d$plastic$2e$json__$28$json$29$__["default"].products;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "relative h-[40vh] bg-gradient-to-r from-[#2C3E50] to-[#34495E]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: "/images/backgrounds/background-plastic-img01.jpg",
                            alt: "단프라 제품",
                            fill: true,
                            className: "object-cover opacity-20",
                            priority: true
                        }, void 0, false, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative h-full flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-4xl md:text-5xl font-bold text-white mb-4",
                                    children: "단프라 (Corrugated Plastic Sheet)"
                                }, void 0, false, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-gray-200",
                                    children: "Corrugated Plastic Sheet - 내구성과 경제성을 겸비한 포장재"
                                }, void 0, false, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-4 bg-theme-secondary",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "text-theme-accent hover:text-theme-primary",
                                children: "홈"
                            }, void 0, false, {
                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                lineNumber: 51,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mx-2 text-theme-muted",
                                children: "/"
                            }, void 0, false, {
                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-theme-muted",
                                children: "제품"
                            }, void 0, false, {
                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                lineNumber: 53,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mx-2 text-theme-muted",
                                children: "/"
                            }, void 0, false, {
                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-theme-primary font-medium",
                                children: "단프라"
                            }, void 0, false, {
                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-theme-secondary",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: products.map((category, categoryIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-3xl font-bold text-theme-primary mb-2",
                                            children: category.category
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 67,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-1 w-24 bg-theme-accent rounded"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 68,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 66,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
                                    children: category.items.map((item, itemIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            onClick: ()=>setSelectedProduct(item),
                                            className: "bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer group",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative h-48 bg-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        src: item.image_url,
                                                        alt: item.model,
                                                        fill: true,
                                                        className: "object-contain p-4 group-hover:scale-105 transition-transform"
                                                    }, void 0, false, {
                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                        lineNumber: 80,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                    lineNumber: 79,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "font-bold text-lg text-gray-900 mb-2",
                                                            children: item.model
                                                        }, void 0, false, {
                                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                            lineNumber: 88,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-1 text-sm text-gray-600",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium",
                                                                            children: "규격:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                            lineNumber: 90,
                                                                            columnNumber: 28
                                                                        }, this),
                                                                        " ",
                                                                        item.specifications
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                    lineNumber: 90,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium",
                                                                            children: "원료:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                            lineNumber: 91,
                                                                            columnNumber: 28
                                                                        }, this),
                                                                        " ",
                                                                        item.material
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                    lineNumber: 91,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium",
                                                                            children: "색상:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                            lineNumber: 92,
                                                                            columnNumber: 28
                                                                        }, this),
                                                                        " ",
                                                                        item.color
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                    lineNumber: 92,
                                                                    columnNumber: 25
                                                                }, this),
                                                                item.features && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium",
                                                                            children: "특징:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                            lineNumber: 94,
                                                                            columnNumber: 30
                                                                        }, this),
                                                                        " ",
                                                                        item.features
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                    lineNumber: 94,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                            lineNumber: 89,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "mt-4 w-full py-2 bg-theme-accent text-white rounded hover:bg-theme-primary transition-colors text-sm font-medium",
                                                            children: "상세보기"
                                                        }, void 0, false, {
                                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                            lineNumber: 97,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, itemIndex, true, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 74,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 72,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, categoryIndex, true, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 64,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-16 bg-gray-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-bold text-gray-900 text-center mb-12",
                            children: "단프라의 주요 특징"
                        }, void 0, false, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 112,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white p-6 rounded-lg shadow-md text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-4xl text-purple-600 mb-4",
                                            children: "💪"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 115,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-xl text-gray-900 mb-2",
                                            children: "내구성"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 116,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600",
                                            children: "단프라 소재로 제작되어 견고하고 오래 사용할 수 있습니다."
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 117,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 114,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white p-6 rounded-lg shadow-md text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-4xl text-purple-600 mb-4",
                                            children: "💰"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 120,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-xl text-gray-900 mb-2",
                                            children: "경제성"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 121,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600",
                                            children: "합리적인 가격으로 경제적인 포장 솔루션을 제공합니다."
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 122,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 119,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white p-6 rounded-lg shadow-md text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-4xl text-purple-600 mb-4",
                                            children: "🎨"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 125,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-xl text-gray-900 mb-2",
                                            children: "다양한 색상"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 126,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600",
                                            children: "청색, 녹색 등 다양한 색상으로 용도에 맞게 선택 가능합니다."
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 127,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white p-6 rounded-lg shadow-md text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-4xl text-purple-600 mb-4",
                                            children: "📦"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 130,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-xl text-gray-900 mb-2",
                                            children: "다양한 크기"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600",
                                            children: "소형부터 대형까지 다양한 크기로 용도에 맞게 선택 가능합니다."
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 132,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 129,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                    lineNumber: 111,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-16 bg-purple-600",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-2xl md:text-3xl font-bold text-white mb-4",
                            children: "맞춤 단프라 솔루션이 필요하신가요?"
                        }, void 0, false, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-purple-100 mb-6",
                            children: "고객의 포장 요구사항에 최적화된 단프라 제품을 제안해드립니다."
                        }, void 0, false, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 142,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/#contact",
                            className: "inline-flex items-center px-6 py-3 rounded-md bg-white text-purple-700 font-semibold hover:bg-purple-50 transition-colors",
                            children: "견적 문의"
                        }, void 0, false, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                    lineNumber: 140,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this),
            selectedProduct && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4",
                onClick: ()=>setSelectedProduct(null),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto",
                    onClick: (e)=>e.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-bold text-gray-900",
                                    children: selectedProduct.model
                                }, void 0, false, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 160,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setSelectedProduct(null),
                                    className: "text-gray-400 hover:text-gray-600 text-3xl font-light leading-none",
                                    children: "×"
                                }, void 0, false, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 161,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 159,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative h-80 bg-white rounded-lg",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                src: selectedProduct.image_url,
                                                alt: selectedProduct.model,
                                                fill: true,
                                                className: "object-contain p-8"
                                            }, void 0, false, {
                                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                lineNumber: 173,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 172,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 mb-3",
                                                        children: "제품 사양"
                                                    }, void 0, false, {
                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                        lineNumber: 184,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-2 text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex border-b border-gray-200 py-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-700 w-1/3",
                                                                        children: "모델명"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 187,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-900 w-2/3",
                                                                        children: selectedProduct.model
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 188,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                lineNumber: 186,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex border-b border-gray-200 py-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-700 w-1/3",
                                                                        children: "규격"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 191,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-900 w-2/3",
                                                                        children: selectedProduct.specifications
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 192,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                lineNumber: 190,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex border-b border-gray-200 py-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-700 w-1/3",
                                                                        children: "원료"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 195,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-900 w-2/3",
                                                                        children: selectedProduct.material
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 196,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                lineNumber: 194,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex border-b border-gray-200 py-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-700 w-1/3",
                                                                        children: "색상"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 199,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-900 w-2/3",
                                                                        children: selectedProduct.color
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 200,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                lineNumber: 198,
                                                                columnNumber: 23
                                                            }, this),
                                                            selectedProduct.features && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex border-b border-gray-200 py-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-700 w-1/3",
                                                                        children: "특징"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 204,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-900 w-2/3",
                                                                        children: selectedProduct.features
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                        lineNumber: 205,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                                lineNumber: 203,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                        lineNumber: 185,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                                lineNumber: 183,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 182,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 170,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-8 flex gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/#contact",
                                            className: "flex-1 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-center font-medium",
                                            onClick: ()=>setSelectedProduct(null),
                                            children: "견적 문의하기"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 215,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$hnk$2f$projects$2f$hnkcreate$2f$npcglobal$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setSelectedProduct(null),
                                            className: "flex-1 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-medium",
                                            children: "닫기"
                                        }, void 0, false, {
                                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                            lineNumber: 222,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                                    lineNumber: 214,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                            lineNumber: 169,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                    lineNumber: 155,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
                lineNumber: 151,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/hnk/projects/hnkcreate/npcglobal/src/app/products/corrugated-sheet/page.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=hnk_projects_hnkcreate_npcglobal_src_173fb4cc._.js.map