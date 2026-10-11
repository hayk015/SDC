(()=>{"use strict";module.exports = [
"[project]/src/components/ui/ElectricBorder.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function hexToRgba(hex, alpha = 1) {
    if (!hex) return `rgba(0,0,0,${alpha})`;
    let h = hex.replace('#', '');
    if (h.length === 3) {
        h = h.split('').map((c)=>c + c).join('');
    }
    const int = parseInt(h.slice(0, 6), 16);
    const r = int >> 16 & 255;
    const g = int >> 8 & 255;
    const b = int & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
const ElectricBorder = ({ children, color = '#5227FF', speed = 1, chaos = 0.12, thickness = 2, borderRadius = 24, className, style })=>{
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const animationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const timeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const lastFrameTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const random = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((x)=>{
        return Math.sin(x * 12.9898) * 43758.5453 % 1;
    }, []);
    const noise2D = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((x, y)=>{
        const i = Math.floor(x);
        const j = Math.floor(y);
        const fx = x - i;
        const fy = y - j;
        const a = random(i + j * 57);
        const b = random(i + 1 + j * 57);
        const c = random(i + (j + 1) * 57);
        const d = random(i + 1 + (j + 1) * 57);
        const ux = fx * fx * (3.0 - 2.0 * fx);
        const uy = fy * fy * (3.0 - 2.0 * fy);
        return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy;
    }, [
        random
    ]);
    const octavedNoise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((x, octaves, lacunarity, gain, baseAmplitude, baseFrequency, time, seed, baseFlatness)=>{
        let y = 0;
        let amplitude = baseAmplitude;
        let frequency = baseFrequency;
        for(let i = 0; i < octaves; i++){
            let octaveAmplitude = amplitude;
            if (i === 0) {
                octaveAmplitude *= baseFlatness;
            }
            y += octaveAmplitude * noise2D(frequency * x + seed * 100, time * frequency * 0.3);
            frequency *= lacunarity;
            amplitude *= gain;
        }
        return y;
    }, [
        noise2D
    ]);
    const getCornerPoint = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((centerX, centerY, radius, startAngle, arcLength, progress)=>{
        const angle = startAngle + progress * arcLength;
        return {
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        };
    }, []);
    const getRoundedRectPoint = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((t, left, top, width, height, radius)=>{
        const straightWidth = width - 2 * radius;
        const straightHeight = height - 2 * radius;
        const cornerArc = Math.PI * radius / 2;
        const totalPerimeter = 2 * straightWidth + 2 * straightHeight + 4 * cornerArc;
        const distance = t * totalPerimeter;
        let accumulated = 0;
        if (distance <= accumulated + straightWidth) {
            const progress = (distance - accumulated) / straightWidth;
            return {
                x: left + radius + progress * straightWidth,
                y: top
            };
        }
        accumulated += straightWidth;
        if (distance <= accumulated + cornerArc) {
            const progress = (distance - accumulated) / cornerArc;
            return getCornerPoint(left + width - radius, top + radius, radius, -Math.PI / 2, Math.PI / 2, progress);
        }
        accumulated += cornerArc;
        if (distance <= accumulated + straightHeight) {
            const progress = (distance - accumulated) / straightHeight;
            return {
                x: left + width,
                y: top + radius + progress * straightHeight
            };
        }
        accumulated += straightHeight;
        if (distance <= accumulated + cornerArc) {
            const progress = (distance - accumulated) / cornerArc;
            return getCornerPoint(left + width - radius, top + height - radius, radius, 0, Math.PI / 2, progress);
        }
        accumulated += cornerArc;
        if (distance <= accumulated + straightWidth) {
            const progress = (distance - accumulated) / straightWidth;
            return {
                x: left + width - radius - progress * straightWidth,
                y: top + height
            };
        }
        accumulated += straightWidth;
        if (distance <= accumulated + cornerArc) {
            const progress = (distance - accumulated) / cornerArc;
            return getCornerPoint(left + radius, top + height - radius, radius, Math.PI / 2, Math.PI / 2, progress);
        }
        accumulated += cornerArc;
        if (distance <= accumulated + straightHeight) {
            const progress = (distance - accumulated) / straightHeight;
            return {
                x: left,
                y: top + height - radius - progress * straightHeight
            };
        }
        accumulated += straightHeight;
        const progress = (distance - accumulated) / cornerArc;
        return getCornerPoint(left + radius, top + radius, radius, Math.PI, Math.PI / 2, progress);
    }, [
        getCornerPoint
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const octaves = 3;
        const lacunarity = 1.6;
        const gain = 0.7;
        const amplitude = chaos;
        const frequency = 8;
        const baseFlatness = 0;
        const displacement = 45;
        const borderOffset = 45;
        let isVisible = true;
        const updateSize = ()=>{
            const rect = container.getBoundingClientRect();
            const width = rect.width + borderOffset * 2;
            const height = rect.height + borderOffset * 2;
            const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.scale(dpr, dpr);
            return {
                width,
                height
            };
        };
        let { width, height } = updateSize();
        let lastDpr = Math.min(window.devicePixelRatio || 1, 1.25);
        const drawElectricBorder = (currentTime)=>{
            if (!canvas || !ctx || !isVisible) {
                animationRef.current = null;
                return;
            }
            const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            if (dpr !== lastDpr) {
                lastDpr = dpr;
                const newSize = updateSize();
                width = newSize.width;
                height = newSize.height;
            }
            const deltaTime = (currentTime - lastFrameTimeRef.current) / 1000;
            timeRef.current += deltaTime * speed;
            lastFrameTimeRef.current = currentTime;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.scale(dpr, dpr);
            ctx.strokeStyle = color;
            ctx.lineWidth = thickness;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            const scale = displacement;
            const left = borderOffset;
            const top = borderOffset;
            const borderWidth = width - 2 * borderOffset;
            const borderHeight = height - 2 * borderOffset;
            const maxRadius = Math.min(borderWidth, borderHeight) / 2;
            const radius = Math.min(borderRadius, maxRadius);
            const approximatePerimeter = 2 * (borderWidth + borderHeight) + 2 * Math.PI * radius;
            const sampleCount = Math.floor(approximatePerimeter / 12);
            ctx.beginPath();
            for(let i = 0; i <= sampleCount; i++){
                const progress = i / sampleCount;
                const point = getRoundedRectPoint(progress, left, top, borderWidth, borderHeight, radius);
                const xNoise = octavedNoise(progress * 8, octaves, lacunarity, gain, amplitude, frequency, timeRef.current, 0, baseFlatness);
                const yNoise = octavedNoise(progress * 8, octaves, lacunarity, gain, amplitude, frequency, timeRef.current, 1, baseFlatness);
                const displacedX = point.x + xNoise * scale;
                const displacedY = point.y + yNoise * scale;
                if (i === 0) {
                    ctx.moveTo(displacedX, displacedY);
                } else {
                    ctx.lineTo(displacedX, displacedY);
                }
            }
            ctx.closePath();
            ctx.stroke();
            animationRef.current = requestAnimationFrame(drawElectricBorder);
        };
        const startAnimation = ()=>{
            if (!animationRef.current && isVisible && !document.hidden) {
                lastFrameTimeRef.current = performance.now();
                animationRef.current = requestAnimationFrame(drawElectricBorder);
            }
        };
        const stopAnimation = ()=>{
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
                animationRef.current = null;
            }
        };
        const resizeObserver = new ResizeObserver(()=>{
            const newSize = updateSize();
            width = newSize.width;
            height = newSize.height;
        });
        resizeObserver.observe(container);
        const intersectionObserver = new IntersectionObserver(([entry])=>{
            isVisible = entry.isIntersecting;
            if (isVisible) {
                startAnimation();
            } else {
                stopAnimation();
            }
        }, {
            rootMargin: '100px'
        });
        intersectionObserver.observe(container);
        const onVisibilityChange = ()=>{
            if (document.hidden) {
                stopAnimation();
            } else {
                startAnimation();
            }
        };
        document.addEventListener('visibilitychange', onVisibilityChange);
        startAnimation();
        return ()=>{
            stopAnimation();
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            document.removeEventListener('visibilitychange', onVisibilityChange);
        };
    }, [
        color,
        speed,
        chaos,
        thickness,
        borderRadius,
        octavedNoise,
        getRoundedRectPoint
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: `relative overflow-visible isolate ${className ?? ''}`,
        style: {
            '--electric-border-color': color,
            borderRadius,
            ...style
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[2]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                    ref: canvasRef,
                    className: "block"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/ElectricBorder.tsx",
                    lineNumber: 360,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ElectricBorder.tsx",
                lineNumber: 359,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 rounded-[inherit] pointer-events-none z-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 rounded-[inherit] pointer-events-none",
                    style: {
                        border: `${thickness}px solid ${hexToRgba(color, 0.65)}`,
                        boxShadow: `0 0 14px ${hexToRgba(color, 0.45)}, inset 0 0 6px ${hexToRgba(color, 0.2)}`
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/ElectricBorder.tsx",
                    lineNumber: 363,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ElectricBorder.tsx",
                lineNumber: 362,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative rounded-[inherit] z-[1] w-full h-full flex flex-col",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/ElectricBorder.tsx",
                lineNumber: 371,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/ElectricBorder.tsx",
        lineNumber: 354,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ElectricBorder;
}),
"[project]/src/components/ui/PixelArt.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PixelDoodle",
    ()=>PixelDoodle,
    "PixelHeart",
    ()=>PixelHeart,
    "PixelPortrait",
    ()=>PixelPortrait,
    "PixelSpark",
    ()=>PixelSpark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const HEART = [
    '011000000110',
    '011011000110',
    '111111111111',
    '111111111111',
    '111111111111',
    '011111111110',
    '011111111110',
    '001111111100',
    '001111111100',
    '000111111000',
    '000011110000',
    '000001100000'
];
function PixelHeart({ cell = '8px', on = '#FE98F4', off = '#52014A', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `grid w-fit [grid-template-columns:repeat(12,minmax(0,1fr))] ${className}`,
        children: HEART.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "aspect-square",
                style: {
                    width: cell,
                    backgroundColor: v === '1' ? on : off
                }
            }, i, false, {
                fileName: "[project]/src/components/ui/PixelArt.tsx",
                lineNumber: 35,
                columnNumber: 11
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
const SPARK = [
    '000000',
    '000100',
    '001110',
    '000100',
    '101001',
    '010010'
];
function PixelSpark({ cell = '4px', color = '#767DE2', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `grid w-fit [grid-template-columns:repeat(6,minmax(0,1fr))] ${className}`,
        children: SPARK.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "aspect-square",
                style: {
                    width: cell,
                    backgroundColor: v === '1' ? color : 'transparent'
                }
            }, i, false, {
                fileName: "[project]/src/components/ui/PixelArt.tsx",
                lineNumber: 74,
                columnNumber: 11
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
const DIANA = [
    '0001111111110000',
    '0011111111111000',
    '0011111111111100',
    '0111111111111110',
    '0111111111111111',
    '1111111111111111',
    '1110111111011111',
    '1110011111001111',
    '1110111111011111',
    '1111111111111111',
    '1111111111111111',
    '1111110111011111',
    '0111111001111110',
    '0111111111111110',
    '0011111111111100',
    '0001111111111000'
];
const MARKO = [
    '0000001111000000',
    '0000111111110000',
    '0001111111111000',
    '0011111111111100',
    '0111111111111110',
    '1111111111111111',
    '1111111111111111',
    '1110111111011111',
    '1110011111001111',
    '1110111111011111',
    '1111111111111111',
    '1111111011111111',
    '0111111111111110',
    '0111111111111110',
    '0011111111111100',
    '0001111111111000'
];
function PixelPortrait({ variant, className = '' }) {
    const rows = variant === 'pink' ? DIANA : MARKO;
    const on = variant === 'pink' ? '#FFB5F8' : '#A9D7FB';
    const off = variant === 'pink' ? '#7D1773' : '#2F5E80';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `aspect-square w-full border-2 border-ink bg-cream p-2 ${className}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full w-full [grid-template-columns:repeat(16,minmax(0,1fr))] grid",
            style: {
                backgroundColor: off
            },
            children: rows.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "aspect-square h-full w-full",
                    style: {
                        backgroundColor: v === '1' ? on : off
                    }
                }, i, false, {
                    fileName: "[project]/src/components/ui/PixelArt.tsx",
                    lineNumber: 145,
                    columnNumber: 13
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/ui/PixelArt.tsx",
            lineNumber: 137,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
const DOODLE = [
    '0011100000111000',
    '0100010001000100',
    '1111111111111111',
    '1011110110111101',
    '1111111111111111',
    '0111111111111110',
    '0011111111111100',
    '0001111111111000',
    '0000111111110000',
    '0000011111100000',
    '0000001111000000',
    '0000000110000000'
];
function PixelDoodle({ cell = '7px', on = '#8A87FF', off = '#A9D7FB', className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `grid w-fit [grid-template-columns:repeat(16,minmax(0,1fr))] ${className}`,
        children: DOODLE.join('').split('').map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "aspect-square",
                style: {
                    width: cell,
                    backgroundColor: v === '1' ? on : off
                }
            }, i, false, {
                fileName: "[project]/src/components/ui/PixelArt.tsx",
                lineNumber: 190,
                columnNumber: 11
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/PixelArt.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/blogData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SDC_BLOGS",
    ()=>SDC_BLOGS,
    "getBlogImage",
    ()=>getBlogImage
]);
function getBlogImage(filename) {
    if (!filename) return undefined;
    const base = filename.split('/').pop();
    return `/images/${base}`;
}
const SDC_BLOGS = [
    {
        id: 'docker-ship-it-once',
        title: 'Docker: Ship It Once, Run It Anywhere',
        tag: 'Dev',
        author: 'Hayakreev',
        date: 'Oct 2026',
        readTime: '5 min read',
        imageUrl: '/src/images/docker_blog.jpg',
        summary: 'Ever heard "it works on my machine"? Docker exists to make that excuse disappear. Docker is a containerization platform that packages an app with everything it needs.',
        content: [
            'Ever heard "it works on my machine"? Docker exists to make that excuse disappear. Docker is a containerization platform that packages an app with everything it needs—libraries, dependencies, configs—into one portable container.',
            'Instead of installing Node, Python, Postgres, and Redis on your laptop, you just write a Dockerfile and a docker-compose.yml. With one command (`docker compose up`), your entire stack is running exactly as it will in production.',
            'Docker has revolutionized how we build, ship, and run applications. If you\'re a developer today, learning Docker isn\'t optional—it\'s a fundamental skill, right alongside Git.'
        ]
    },
    {
        id: 'fde-not-software-engineer',
        title: 'Forget "Software Engineer" - Everyone Wants to Be a Forward Deployed Engineer Now',
        tag: 'Career',
        author: 'Ananthika',
        date: 'Oct 2026',
        readTime: '5 min read',
        imageUrl: '/images/ananthika-blog.jpg',
        summary: 'Scroll through AI company job boards in 2026 and you\'ll see it everywhere: Forward Deployed Engineer (FDE). Not "Software Engineer." Not "Solutions Architect."',
        content: [
            'Scroll through AI company job boards in 2026 and you\'ll see it everywhere: Forward Deployed Engineer (FDE). Not "Software Engineer." Not "Solutions Architect." A brand-new title, hiring aggressively at OpenAI, Anthropic, and Palantir.',
            'So what is an FDE? They are engineers who don\'t just build the product—they build it alongside the customer. Instead of sitting behind a Jira board, FDEs sit in the customer\'s office, understanding their specific problems, and writing code to make the AI product actually work for them.',
            'As AI models become more generic, the real value is in integration. Companies don\'t need more people building foundation models; they need people who can mold those models to solve specific business problems. That is why the FDE is the hottest job in tech right now.'
        ]
    },
    {
        id: 'ai-wont-replace-students',
        title: 'AI Won\'t Replace Students—But Students Who Use AI Will Lead the Future',
        tag: 'AI',
        author: 'Harish Raja R',
        date: 'Oct 2026',
        readTime: '4 min read',
        imageUrl: '/src/images/harish-blog.jpg',
        summary: 'Artificial Intelligence is no longer a futuristic concept—it\'s already transforming the way students learn, build, and innovate.',
        content: [
            'Artificial Intelligence is no longer a futuristic concept—it\'s already transforming the way students learn, build, and innovate. From generating code in seconds to creating presentations, analyzing research papers, and drafting essays, AI is the ultimate cheat code.',
            'But there is a fear: Will AI replace us? The short answer is no. AI won\'t replace students, but students who know how to use AI effectively will absolutely replace those who don\'t.',
            'The key is to treat AI as a co-pilot, not a replacement for your own brain. Use it to overcome writer\'s block, debug your code faster, or explain complex topics. But always understand the output. The future belongs to those who master the tools of their time.'
        ]
    },
    {
        id: 'hackers-tricking-ai-agents',
        title: 'How Hackers Are Tricking AI Agents Into Working for Them',
        tag: 'Security',
        author: 'Bhuvanesh',
        date: 'Oct 2026',
        readTime: '6 min read',
        imageUrl: '/src/images/bhuvanesh-blog.jpg',
        summary: 'Right now, AI tools like ChatGPT Atlas and Claude are being given browsers, email access, and the ability to click around the internet on your behalf.',
        content: [
            'Right now, AI tools like ChatGPT Atlas and Claude are being given browsers, email access, and the ability to click around the internet on your behalf. That\'s genuinely useful. It\'s also opened up a security problem.',
            'Hackers are using techniques like Prompt Injection to manipulate AI agents. By hiding malicious instructions on web pages or inside documents, they can trick an AI agent into performing unintended actions—like exfiltrating data or forwarding emails.',
            'As we move from chatbots to agentic AI, securing these agents becomes critical. We need robust guardrails, input sanitization, and a fundamental rethink of how we authorize AI actions.'
        ]
    },
    {
        id: 'demystifying-mcp-rag-agents',
        title: 'Demystifying MCP, RAG, and AI Agents',
        tag: 'AI',
        author: 'Dharshini',
        date: 'Oct 2026',
        readTime: '7 min read',
        imageUrl: '/images/dharshini-blog.jpg',
        summary: 'If you\'re learning AI or building AI applications, you\'ve probably come across terms like RAG, MCP, and AI Agents.',
        content: [
            'If you\'re learning AI or building AI applications, you\'ve probably come across terms like RAG, MCP, and AI Agents. These aren\'t just buzzwords—they exist because developers kept running into real problems while building AI apps.',
            'RAG (Retrieval-Augmented Generation) solves the problem of AI hallucination by giving the model access to your specific data. Instead of guessing, the AI looks up the facts first.',
            'MCP (Model Context Protocol) is the new standard for connecting AI models to external tools and data sources. It\'s like USB-C for AI.',
            'AI Agents are systems that use LLMs as their reasoning engine to take actions and achieve goals. Understanding these three concepts is essential for modern AI engineering.'
        ]
    },
    {
        id: 'prompt-engineering-skill',
        title: 'Prompt Engineering: The Skill That Will Define Every AI Developer',
        tag: 'AI',
        author: 'Vijayaganth',
        date: 'Oct 2026',
        readTime: '5 min read',
        imageUrl: '/src/images/vijayaganth-blog.jpg',
        summary: 'A few years ago, interacting with Artificial Intelligence mostly meant typing a question into a chatbot and hoping for the best.',
        content: [
            'A few years ago, interacting with Artificial Intelligence mostly meant typing a question into a chatbot and hoping for the best. Today, prompting is a rigorous engineering discipline.',
            'Good prompt engineering involves techniques like Few-Shot Prompting, Chain of Thought, and ReAct. It\'s about providing the right context, setting strict constraints, and designing interactions that are predictable and robust.',
            'As AI becomes more integrated into our workflows, the ability to communicate effectively with these models—to write a prompt that gets exactly what you want on the first try—will be one of the most valuable skills a developer can have.'
        ]
    },
    {
        id: 'understanding-agentic-ai',
        title: 'Understanding Agentic AI: The Next Step in Artificial Intelligence',
        tag: 'AI',
        author: 'Adhi Dev',
        date: 'Oct 2026',
        readTime: '6 min read',
        imageUrl: '/src/images/adhidev-blog.jpg',
        summary: 'Artificial Intelligence has come a long way—from rule-based programs to machine learning and today\'s powerful generative AI models. Now, a new concept is gaining attention: Agentic AI.',
        content: [
            'Artificial Intelligence has come a long way—from rule-based programs to machine learning and today\'s powerful generative AI models. Now, a new concept is gaining attention: Agentic AI.',
            'Unlike traditional AI that simply responds to a prompt, an Agentic AI is autonomous. It can break down a high-level goal into steps, use tools (like a browser or a terminal), and course-correct when things go wrong.',
            'We are moving from AI as an "answering machine" to AI as a "co-worker." Agentic systems will revolutionize software engineering, data analysis, and countless other fields.'
        ]
    },
    {
        id: 'vibe-coding-prototype',
        title: 'Vibe Coding: Fast Prototype or Future Tech Debt?',
        tag: 'Dev',
        author: 'Lathikka',
        date: 'Oct 2026',
        readTime: '4 min read',
        imageUrl: '/src/images/lathikka-blog.jpg',
        summary: 'Not long ago, building an app meant hours of setup, syntax errors, and Stack Overflow tabs. Today you can type "build me a task manager" and a working app appears.',
        content: [
            'Not long ago, building an app meant hours of setup, syntax errors, and Stack Overflow tabs. Today you can type "build me a task manager with login and a dashboard," and a working app appears in minutes. That\'s vibe coding.',
            'It\'s incredibly fun and productive. You describe the "vibe" of what you want, and the AI handles the boilerplate. But there\'s a catch.',
            'When you don\'t understand the code the AI generated, you are accumulating massive technical debt. When it breaks, and it will break, debugging a mess of AI-generated spaghetti code is a nightmare. Vibe coding is great for prototypes, but for production, you still need to be a software engineer.'
        ]
    },
    {
        id: 'ai-knows-when-it-doesnt-know',
        title: 'Can We Build AI That Knows When It Doesn\'t Know?',
        tag: 'AI',
        author: 'Keerthana',
        date: 'Oct 2026',
        readTime: '5 min read',
        imageUrl: '/src/images/keerthana-blog.jpg',
        summary: 'One of the biggest problems with current Large Language Models is their overconfidence. They will confidently hallucinate an answer rather than admit they don\'t know.',
        content: [
            'One of the biggest problems with current Large Language Models is their overconfidence. They will confidently hallucinate a perfectly plausible-sounding answer rather than simply say, "I don\'t know."',
            'This is a major barrier to trusting AI in high-stakes domains like medicine or law. Researchers are working on techniques to improve AI calibration—making the model\'s confidence match its actual accuracy.',
            'Building AI that can express uncertainty, ask clarifying questions, and gracefully decline to answer when it lacks information is the next major frontier in AI safety.'
        ]
    },
    {
        id: 'internet-has-a-memory',
        title: 'The Internet Has a Memory: What Happens After You Delete Something?',
        tag: 'Security',
        author: 'Aakash',
        date: 'Oct 2026',
        readTime: '4 min read',
        imageUrl: '/src/images/aakash-blog.jpg',
        summary: 'You delete a photo. It disappears from your gallery. You delete a message. The conversation looks clean. You empty your recycle bin and assume the file is gone. But is it?',
        content: [
            'You delete a photo. It disappears from your gallery. You delete a message. The conversation looks clean. You empty your recycle bin and assume the file is gone. But here is the strange part: Deleting something on the internet rarely means it is actually destroyed.',
            'From data backups and web archives like the Wayback Machine to shadow profiles and cached search results, your data lives on. Companies hold onto "deleted" data for analytics or legal compliance.',
            'Understanding how digital retention works is crucial for protecting your privacy. The internet never truly forgets, so think twice before you post.'
        ]
    },
    {
        id: 'digital-twins-simulating-reality',
        title: 'Digital Twins: Simulating Reality Before It Happens',
        tag: 'Dev',
        author: 'Janani',
        date: 'Oct 2026',
        readTime: '5 min read',
        imageUrl: '/src/images/janani-blog.jpg',
        summary: 'Imagine being able to test a new factory layout, predict a machine failure, or simulate a city\'s traffic without changing anything in the real world.',
        content: [
            'Imagine being able to test a new factory layout, predict a machine failure, or simulate a city\'s traffic without changing anything in the real world. What if you could experiment with reality before it actually happens?',
            'This is the promise of Digital Twins. A digital twin is a virtual replica of a physical object, process, or system. By feeding real-time sensor data into the twin, engineers can monitor performance and run simulations.',
            'From optimizing wind farms to personalized medicine and urban planning, digital twins are bridging the physical and digital worlds, allowing us to innovate faster and safer.'
        ]
    },
    {
        id: 'how-we-built-new-sdc-website',
        title: 'How We Built The New SDC Website',
        tag: 'Featured',
        author: 'SDC Web Team',
        date: 'July 2026',
        readTime: '6 min read',
        imageUrl: '/images/sdc-website-preview.png',
        summary: 'Behind the redesign: translating a strong reference into a campus-ready site, building reusable sections, improving navigation, and keeping the SDC color language intact.',
        featured: true,
        content: [
            'When we set out to build the new Student Developers Cell website, our primary goal was combining retro pixel charm with high-performance, modern web development standards.',
            'We kept the distinct poster mat layout—a triple-bordered visual frame inspired by classic computing flyers and zines—while rebuilding the code from the ground up in Next.js, TypeScript, and Tailwind CSS.',
            'One of the biggest technical challenges was implementing seamless animations without compromising on bundle size or frame rate. By utilizing native IntersectionObserver APIs and CSS transform keyframes, we ensured a constant 60fps across both desktop and mobile devices.',
            'Accessibility was also front-and-center: full keyboard navigability, semantic ARIA markup for interactive disclosure elements, and a skip-to-content bypass for screen reader users.'
        ]
    },
    {
        id: 'git-and-github-first-time-contributors',
        title: 'Git And GitHub For First-Time Contributors',
        tag: 'Tutorial',
        author: 'Open Source Cell',
        date: 'Jul 2026',
        readTime: '4 min read',
        imageUrl: '/images/git-workshop.jpg',
        summary: 'Everything a beginner needs to open a first pull request, understand branches, and collaborate without fear.',
        content: [
            'Contributing to open source for the first time can feel intimidating, but every senior engineer was once a beginner staring at their terminal.',
            'The most important foundation is understanding branches and remotes. Never push directly to main—always create a descriptive feature branch such as `git checkout -b feature/add-dark-mode`.',
            'Make small, atomic commits with clear messages. If something goes wrong, you can always revert or rebase without losing work.',
            'Remember: maintainers welcome polite questions, clear reproduction steps in issues, and documentation fixes just as much as large feature PRs!'
        ]
    },
    {
        id: 'inside-24-hour-build-sprint',
        title: 'Inside A 24-Hour Build Sprint',
        tag: 'Story',
        author: 'Event Ops',
        date: 'Jun 2026',
        readTime: '5 min read',
        imageUrl: '/images/hackathon-sprint.jpg',
        summary: 'What happens from problem statement to final demo, and how teams can stay focused when the clock is loud.',
        content: [
            'At 9:00 AM on Saturday, twenty teams gathered in the main lab. By 9:00 AM Sunday, fifteen fully working prototypes were deployed live on the internet.',
            'The secret to winning hackathons is not writing the most code—it is ruthlessly scoping your MVP within the first two hours.',
            'Teams that spent hours arguing over databases ended up with half-finished backends. Teams that mocked their API and polished the core user journey shipped on time.',
            'Speed coding events teach you to trust your instincts, communicate rapidly, and build lasting friendships in high-intensity environments.'
        ]
    },
    {
        id: 'prompting-is-not-magic',
        title: 'Prompting Is Not Magic, It Is Interface Design',
        tag: 'AI',
        author: 'AI Guild',
        date: 'Jun 2026',
        readTime: '5 min read',
        imageUrl: '/images/pitch-workshop.jpg',
        summary: 'A practical note on turning vague AI experiments into repeatable workflows, evaluation loops, and useful tools.',
        content: [
            'Too often, people treat Large Language Models like mysterious oracles. In reality, working with AI is an exercise in strict system specification and interface ergonomics.',
            'Clear context boundaries, schema enforcement with tools like JSON schema / Pydantic, and systematic unit test evals make the difference between a parlor trick and reliable production software.',
            'When designing agentic workflows, always establish guardrails, deterministic fallback logic, and human-in-the-loop checkpoints.'
        ]
    },
    {
        id: 'open-source-builds-student-portfolio',
        title: 'How Open Source Builds A Student Portfolio',
        tag: 'Career',
        author: 'Open Source Cell',
        date: 'May 2026',
        readTime: '4 min read',
        imageUrl: '/images/team-2.jpg',
        summary: 'Why issues, documentation, code review, and merged pull requests tell a stronger story than certificates alone.',
        content: [
            'Recruiters look at hundreds of identical resumes filled with generic tutorial projects. A public GitHub profile with merged pull requests in respected repositories immediately stands out.',
            'Open source demonstrates that you understand version control, can communicate with strangers respectfully, and write code that meets real-world review guidelines.',
            'Start small: fix a typo in documentation, write a failing unit test for an open issue, or triage bugs. Every step counts.'
        ]
    },
    {
        id: 'designing-club-events-students-actually-finish',
        title: 'Designing Club Events Students Actually Finish',
        tag: 'Workshop',
        author: 'Event Ops',
        date: 'Apr 2026',
        readTime: '4 min read',
        imageUrl: '/images/club-coding-event.jpg',
        summary: 'Lessons from workshops and showcases: smaller scopes, clearer outcomes, tighter mentoring, better demos.',
        content: [
            'In our early days, workshops tried to teach full-stack web development in 3 hours. Naturally, half the room got stuck on environment setup.',
            'We switched to scaffolded browser environments (StackBlitz, CodeSandbox) and bite-sized 9-minute speed pairing sprints.',
            'Completion rates jumped from 35% to over 85%. When students leave with a working URL they can share on WhatsApp or LinkedIn, they come back every single week.'
        ]
    },
    {
        id: 'deploying-first-full-stack-app',
        title: 'Deploying Your First Full-Stack App',
        tag: 'Dev',
        author: 'SDC Web Team',
        date: 'Mar 2026',
        readTime: '5 min read',
        imageUrl: '/images/neon_launch.png',
        summary: 'From localhost to production: choosing a host, handling environment variables, setting up CI, and debugging the first deployment failure.',
        content: [
            'Nothing beats the feeling of seeing your app accessible worldwide on a custom domain.',
            'We walk through setting up automated GitHub Actions workflows, hosting frontends on Vercel/Netlify, managing backend containers on Railway/Render, and provisioning free PostgreSQL databases with Supabase or Neon.',
            'Never commit `.env` secrets into Git repositories! Always configure environment variables in your deployment dashboard.'
        ]
    },
    {
        id: 'why-we-code-review-everything',
        title: 'Why We Code Review Everything',
        tag: 'Culture',
        author: 'SDC Web Team',
        date: 'Feb 2026',
        readTime: '4 min read',
        imageUrl: '/images/team-1.jpg',
        summary: 'Code review is not about catching bugs. It is about making everyone on the team better at reading, writing, and thinking about code.',
        content: [
            'At SDC, every pull request requires at least one peer approval before merging.',
            'Code review is a conversation, not a gatekeeping test. Reviewers learn alternative approaches, while authors receive constructive feedback on architectural patterns and edge cases.',
            'We use automated formatters and linters so humans never have to debate indentation or semicolons during reviews.'
        ]
    }
];
}),
"[project]/src/hooks/useScrollReveal.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useScrollReveal",
    ()=>useScrollReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function useScrollReveal(options = {}) {
    const { threshold = 0.15, rootMargin = '0px 0px -40px 0px', once = true } = options;
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry])=>{
            if (entry.isIntersecting) {
                setIsVisible(true);
                if (once) observer.unobserve(el);
            } else if (!once) {
                setIsVisible(false);
            }
        }, {
            threshold,
            rootMargin
        });
        observer.observe(el);
        return ()=>observer.disconnect();
    }, [
        threshold,
        rootMargin,
        once
    ]);
    return {
        ref,
        isVisible
    };
}
}),
"[project]/src/page-components/BlogPage.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BlogPage",
    ()=>BlogPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/blogData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/PixelArt.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ElectricBorder$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ElectricBorder.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useScrollReveal$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useScrollReveal.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavigationContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.mjs [app-ssr] (ecmascript) <export default as Calendar>");
"use client";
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
const CATEGORIES = [
    'All',
    'Tutorial',
    'Story',
    'AI',
    'Career',
    'Workshop',
    'Dev',
    'Culture'
];
function BlogPage() {
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All');
    const [activeArticle, setActiveArticle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const { ref, isVisible } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useScrollReveal$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollReveal"])();
    const { navigate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useNavigation"])();
    const featured = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SDC_BLOGS"].find((b)=>b.featured) || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SDC_BLOGS"][0];
    const filteredPosts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let posts = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SDC_BLOGS"].filter((b)=>!b.featured);
        if (selectedCategory !== 'All') {
            posts = posts.filter((b)=>b.tag.toLowerCase() === selectedCategory.toLowerCase());
        }
        return posts;
    }, [
        selectedCategory
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-cream",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-b-2 border-ink bg-sky px-6 py-10 md:px-10 md:py-14",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel text-[11px] text-ink md:text-xs",
                                    children: "SDC CIT / BUILD LOGS & STORIES"
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl md:text-6xl",
                                    children: [
                                        "The",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 50,
                                            columnNumber: 15
                                        }, this),
                                        "Blog",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-pink",
                                            children: "."
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 51,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-4 max-w-lg text-base leading-snug text-ink md:text-lg",
                                    children: "Stories, tutorials, and engineering reflections from students learning in public. Every article helps you skip the struggle."
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 flex flex-wrap items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "day-chip",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "pixel text-[10px]",
                                                children: [
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SDC_BLOGS"].length,
                                                    " ARTICLES"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                lineNumber: 58,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 57,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-hard",
                                            children: "Read / Learn / Build"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 60,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/page-components/BlogPage.tsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative hidden items-center justify-center lg:flex",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "blob-magenta relative h-64 w-full max-w-xs border-[3px] border-ink shadow-hard card-hover",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelHeart"], {
                                        cell: "12px",
                                        on: "#FFB5F8",
                                        off: "#52014A",
                                        className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 68,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute right-6 top-6 h-10 w-10 rounded-full border-[3px] border-ink bg-lime animate-pulse-soft"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 74,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute bottom-6 left-6 h-8 w-8 rounded-full border-[3px] border-ink bg-cream animate-pulse-soft"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 75,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                        cell: "5px",
                                        color: "#FFFFFF",
                                        className: "absolute right-8 bottom-8 animate-pulse-soft"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 76,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute -left-6 -top-4 rotate-[-6deg] border-[3px] border-ink bg-lime px-3 py-2 shadow-hard",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "pixel text-[9px]",
                                            children: "ENGINEERING NOTES"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 78,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 77,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/BlogPage.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/page-components/BlogPage.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/page-components/BlogPage.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "border-b-2 border-ink bg-cream px-6 py-12 md:px-10 md:py-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "section-head mb-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "pixel text-xs text-ink md:text-sm",
                            children: "FEATURED DISPATCH"
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/BlogPage.tsx",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/page-components/BlogPage.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "overflow-hidden rounded-[36px] border-[3px] border-ink bg-creamDeep p-7 md:p-10 shadow-hard card-hover",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rounded-full border-2 border-ink bg-pink px-3.5 py-1 text-xs font-black uppercase text-ink",
                                                    children: featured.tag
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 95,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex items-center gap-1.5 text-xs font-bold text-inkSoft",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                            size: 13
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                                            lineNumber: 99,
                                                            columnNumber: 19
                                                        }, this),
                                                        featured.date
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 98,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex items-center gap-1.5 text-xs font-bold text-inkSoft",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                            size: 13
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                                            lineNumber: 103,
                                                            columnNumber: 19
                                                        }, this),
                                                        featured.readTime
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 102,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 94,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-4 font-display text-2xl font-black uppercase leading-tight md:text-4xl",
                                            children: featured.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 108,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-base font-medium leading-relaxed text-ink md:text-lg",
                                            children: featured.summary
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 112,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-display text-xs font-bold uppercase tracking-wider text-peri",
                                                    children: [
                                                        "By ",
                                                        featured.author
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 117,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "primary",
                                                    size: "md",
                                                    onClick: ()=>setActiveArticle(featured),
                                                    children: "Read Story"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 116,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 93,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative min-h-[220px] lg:min-h-[280px] overflow-hidden rounded-[28px] border-[3px] border-ink bg-sky shadow-hard",
                                    children: featured.imageUrl && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getBlogImage"])(featured.imageUrl) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getBlogImage"])(featured.imageUrl),
                                        alt: featured.title,
                                        className: "h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 132,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "blob-indigo relative flex h-full min-h-[220px] w-full items-center justify-center p-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelHeart"], {
                                                cell: "10px",
                                                on: "#AEADFF",
                                                off: "#1714B0",
                                                className: "animate-float"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                lineNumber: 139,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                                cell: "5px",
                                                color: "#FFFFFF",
                                                className: "absolute right-4 bottom-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                lineNumber: 140,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 138,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/page-components/BlogPage.tsx",
                            lineNumber: 92,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/page-components/BlogPage.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/page-components/BlogPage.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "sticky top-[73px] z-20 border-b-2 border-ink bg-creamDeep/95 backdrop-blur px-6 py-4 md:px-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "pixel mr-2 text-[10px] text-inkSoft",
                            children: "TOPICS:"
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/BlogPage.tsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this),
                        CATEGORIES.map((cat)=>{
                            const active = selectedCategory === cat;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setSelectedCategory(cat),
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('rounded-full border-2 border-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider transition-all', active ? 'bg-lime text-ink shadow-[3px_3px_0_#000] -translate-y-0.5' : 'bg-cream text-ink hover:bg-lime/30'),
                                children: cat
                            }, cat, false, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 155,
                                columnNumber: 15
                            }, this);
                        })
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/page-components/BlogPage.tsx",
                    lineNumber: 150,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/page-components/BlogPage.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "px-6 py-12 md:px-10 md:py-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: ref,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('grid gap-6 md:grid-cols-2 lg:grid-cols-3 reveal', isVisible && 'visible'),
                        children: filteredPosts.map((post, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('flex flex-col justify-between overflow-hidden rounded-[32px] border-2 border-ink bg-cream p-7 card-hover shadow-hard-soft', `stagger-${i % 3 + 1}`),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            post.imageUrl && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getBlogImage"])(post.imageUrl) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('mb-4 w-full overflow-hidden rounded-[20px] border-2 border-ink shadow-hard-soft transition-all duration-300', post.id === 'demystifying-mcp-rag-agents' ? 'aspect-[4/3] bg-[#FAF8F5] flex items-center justify-center p-2' : post.id === 'fde-not-software-engineer' ? 'aspect-video bg-white flex items-center justify-center p-2' : 'aspect-video bg-sky/20'),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getBlogImage"])(post.imageUrl),
                                                    alt: post.title,
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('h-full w-full transition-transform duration-300 hover:scale-105', post.id === 'demystifying-mcp-rag-agents' || post.id === 'fde-not-software-engineer' ? 'object-contain' : 'object-cover object-center'),
                                                    loading: "lazy"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 202,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                lineNumber: 192,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel rounded-full border border-ink bg-creamDeep px-3 py-1 text-[9px] font-bold uppercase text-ink",
                                                        children: post.tag
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                                        lineNumber: 216,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1 text-[11px] font-bold text-inkSoft",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                size: 12
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                                lineNumber: 220,
                                                                columnNumber: 21
                                                            }, this),
                                                            post.readTime
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                                        lineNumber: 219,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                lineNumber: 215,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "mt-4 font-display text-xl font-black uppercase leading-tight tracking-tight text-ink md:text-2xl",
                                                children: post.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                lineNumber: 225,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 text-sm font-medium leading-relaxed text-inkSoft line-clamp-3",
                                                children: post.summary
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                                lineNumber: 229,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 border-t border-ink/15 pt-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-extrabold text-peri",
                                                    children: post.author
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 236,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setActiveArticle(post),
                                                    className: "inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-ink transition-colors hover:text-peri",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Read"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                                            lineNumber: 244,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            size: 13,
                                                            strokeWidth: 2.5
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                                            lineNumber: 245,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                                    lineNumber: 239,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 235,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 234,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, post.id, true, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 183,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/page-components/BlogPage.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-16 overflow-hidden rounded-[36px] border-[3px] border-ink bg-pink p-8 md:p-12 shadow-hard",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-start justify-between gap-6 md:flex-row md:items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "pixel text-[10px] text-ink",
                                            children: "SUBMISSIONS OPEN"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 257,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-2 font-display text-2xl font-black uppercase md:text-4xl text-ink",
                                            children: "Want to write for SDC?"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 258,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 max-w-xl text-base font-medium text-ink md:text-lg",
                                            children: "We help you refine your draft, create illustrations, and publish your work in front of hundreds of student makers."
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 261,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 256,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "primary",
                                    size: "lg",
                                    onClick: ()=>navigate('contact'),
                                    children: "Submit an Article"
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 265,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/page-components/BlogPage.tsx",
                            lineNumber: 255,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/page-components/BlogPage.tsx",
                        lineNumber: 254,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/page-components/BlogPage.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this),
            activeArticle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "dialog",
                "aria-modal": "true",
                className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/75 backdrop-blur-sm animate-fade-in",
                onClick: (e)=>{
                    if (e.target === e.currentTarget) setActiveArticle(null);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ElectricBorder$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    color: "#00D2FF",
                    borderRadius: 36,
                    thickness: 3,
                    chaos: 0.14,
                    className: "w-full max-w-2xl max-h-[90vh]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative max-h-[90vh] w-full overflow-y-auto rounded-[36px] border-[4px] border-ink bg-cream p-7 md:p-10 shadow-hard",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setActiveArticle(null),
                                className: "absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-pink p-1 shadow-hard transition-transform active:scale-95 hover:rotate-90",
                                "aria-label": "Close article",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 20,
                                    strokeWidth: 2.5
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 300,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 294,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2 pt-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-full border border-ink bg-lime px-3 py-1 text-xs font-black uppercase text-ink",
                                        children: activeArticle.tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 304,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-bold text-inkSoft",
                                        children: [
                                            activeArticle.date,
                                            " · ",
                                            activeArticle.readTime
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 307,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 303,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mt-4 font-display text-2xl font-black uppercase leading-tight md:text-3xl text-ink",
                                children: activeArticle.title
                            }, void 0, false, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 312,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm font-bold text-peri",
                                children: [
                                    "By ",
                                    activeArticle.author
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 316,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 border-t-2 border-ink/20 pt-6 space-y-4 text-base leading-relaxed text-ink",
                                children: [
                                    activeArticle.imageUrl && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getBlogImage"])(activeArticle.imageUrl) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('mb-6 overflow-hidden rounded-[24px] border-2 border-ink shadow-hard flex items-center justify-center', activeArticle.id === 'demystifying-mcp-rag-agents' ? 'bg-[#FAF8F5] p-3' : activeArticle.id === 'fde-not-software-engineer' || activeArticle.id === 'how-we-built-new-sdc-website' ? 'bg-white p-2' : 'bg-sky/20'),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$blogData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getBlogImage"])(activeArticle.imageUrl),
                                            alt: activeArticle.title,
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('w-full transition-transform duration-300', activeArticle.id === 'demystifying-mcp-rag-agents' || activeArticle.id === 'fde-not-software-engineer' || activeArticle.id === 'how-we-built-new-sdc-website' ? 'max-h-[520px] object-contain' : 'max-h-80 object-cover object-center')
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 332,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/BlogPage.tsx",
                                        lineNumber: 322,
                                        columnNumber: 19
                                    }, this),
                                    activeArticle.content.map((paragraph, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: paragraph
                                        }, idx, false, {
                                            fileName: "[project]/src/page-components/BlogPage.tsx",
                                            lineNumber: 345,
                                            columnNumber: 19
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 320,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-8 flex justify-end border-t border-ink/20 pt-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "secondary",
                                    size: "md",
                                    onClick: ()=>setActiveArticle(null),
                                    children: "Close Article"
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/BlogPage.tsx",
                                    lineNumber: 350,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/page-components/BlogPage.tsx",
                                lineNumber: 349,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/page-components/BlogPage.tsx",
                        lineNumber: 293,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/page-components/BlogPage.tsx",
                    lineNumber: 286,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/page-components/BlogPage.tsx",
                lineNumber: 278,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/page-components/BlogPage.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
}),
];})()

//# sourceMappingURL=src_0ujr1v2gw31tu._.js.map