(()=>{"use strict";module.exports = [
"[project]/src/components/ui/MemberCubeModal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemberCubeModal",
    ()=>MemberCubeModal,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/PixelArt.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$git$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderGit2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/folder-git-2.mjs [app-ssr] (ecmascript) <export default as FolderGit2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.mjs [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/share-2.mjs [app-ssr] (ecmascript) <export default as Share2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/compass.mjs [app-ssr] (ecmascript) <export default as Compass>");
"use client";
;
;
;
;
;
;
;
function MemberCubeModal({ member, onClose }) {
    const [currentFace, setCurrentFace] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [imgError, setImgError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mouseTilt, setMouseTilt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dragAngle, setDragAngle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: -5,
        y: 0
    });
    const [isHoveringOptions, setIsHoveringOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isManualMode, setIsManualMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const viewportRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dragStartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0,
        startAngleY: 0,
        startAngleX: -5
    });
    const isFaculty = member ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isFacultyMember"])(member) : false;
    const maxFaces = isFaculty ? 2 : 3;
    // Reset face and states when member changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setCurrentFace(0);
        setImgError(false);
        setMouseTilt({
            x: 0,
            y: 0
        });
        setDragAngle({
            x: -5,
            y: 0
        });
        setIsHoveringOptions(false);
        setIsManualMode(false);
    }, [
        member
    ]);
    // Lock body scroll while modal is open
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (member) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return ()=>{
            document.body.style.overflow = '';
        };
    }, [
        member
    ]);
    // Manual face selection: locks the cube to chosen face so mouse movement doesn't override it
    const handleSelectFaceManual = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((face)=>{
        setCurrentFace(face);
        setMouseTilt({
            x: 0,
            y: 0
        });
        setIsManualMode(true); // Permanently lock face while browsing with options
    }, []);
    // Close on Escape key and rotate with arrow keys
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!member) return;
        const handleKeyDown = (e)=>{
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') {
                const next = (currentFace + 1) % maxFaces;
                handleSelectFaceManual(next);
            }
            if (e.key === 'ArrowLeft') {
                const prev = (currentFace - 1 + maxFaces) % maxFaces;
                handleSelectFaceManual(prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return ()=>window.removeEventListener('keydown', handleKeyDown);
    }, [
        member,
        onClose,
        maxFaces,
        currentFace,
        handleSelectFaceManual
    ]);
    // Track mouse movement to move the cube and change face in respective direction
    // ONLY active directly over the 3D viewport, completely disabled when using options/buttons
    const handleMouseMove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        if (isDragging || isHoveringOptions) return;
        // If hovering over any buttons, links, or controls inside the face: FREEZE movement!
        const target = e.target;
        if (target.closest('button, a, input, [data-options-panel="true"]')) {
            // Just return to FREEZE the cube in its current tilted position
            // Do NOT reset to {0,0}, otherwise the link moves out from under the cursor!
            return;
        }
        const rect = viewportRef.current?.getBoundingClientRect();
        if (!rect) return;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // Normalized coordinates: -1 (far left/top) to +1 (far right/bottom)
        const relX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width * 0.75)));
        const relY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height * 0.75)));
        // Dynamic 3D tilt: cube tilts towards mouse position
        const tiltY = relX * 20;
        const tiltX = -relY * 16;
        setMouseTilt({
            x: tiltX,
            y: tiltY
        });
        // Change face when mouse moves in respective direction ONLY if user hasn't locked via options
        if (!isManualMode) {
            if (relX > 0.35) {
                setCurrentFace(1);
            } else if (relX < -0.35 && !isFaculty) {
                setCurrentFace(2);
            } else if (Math.abs(relX) < 0.22) {
                setCurrentFace(0);
            }
        }
    }, [
        isDragging,
        isHoveringOptions,
        isFaculty,
        isManualMode
    ]);
    const handleMouseLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (!isDragging) {
            setMouseTilt({
                x: 0,
                y: 0
            });
        }
    }, [
        isDragging
    ]);
    // Drag-to-rotate support on the viewport only
    const handlePointerDown = (e)=>{
        // Only drag when clicking viewport/cube area, not interactive links/buttons
        if (e.target.closest('button, a, input, [data-options-panel="true"]')) return;
        setIsDragging(true);
        setIsManualMode(false); // Dragging resets manual lock so user can freely interact
        const baseAngleY = currentFace === 0 ? 0 : currentFace === 1 ? -90 : 90;
        dragStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            startAngleY: baseAngleY,
            startAngleX: -5
        };
    };
    const handlePointerMove = (e)=>{
        if (!isDragging) return;
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        const newAngleY = dragStartRef.current.startAngleY + dx * 0.5;
        const newAngleX = Math.max(-30, Math.min(30, dragStartRef.current.startAngleX - dy * 0.4));
        setDragAngle({
            x: newAngleX,
            y: newAngleY
        });
    };
    const handlePointerUp = ()=>{
        if (!isDragging) return;
        setIsDragging(false);
        // Snap to nearest face based on current drag angle
        const normAngle = ((dragAngle.y % 360 + 360) % 360 + 360) % 360;
        if (normAngle >= 45 && normAngle < 135 && !isFaculty) {
            setCurrentFace(2); // Left (Projects)
        } else if (normAngle >= 225 && normAngle < 315) {
            setCurrentFace(1); // Right (Socials)
        } else {
            setCurrentFace(0); // Front (Profile)
        }
        setDragAngle({
            x: -5,
            y: 0
        });
    };
    if (!member || typeof document === 'undefined') return null;
    const projects = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getMemberProjects"])(member);
    // Calculate composite 3D rotation:
    const baseAngleY = currentFace === 0 ? 0 : currentFace === 1 ? -90 : 90;
    const effectiveTiltX = isHoveringOptions ? 0 : mouseTilt.x;
    const effectiveTiltY = isHoveringOptions ? 0 : mouseTilt.y;
    const finalRotY = isDragging ? dragAngle.y : baseAngleY + effectiveTiltY;
    const finalRotX = isDragging ? dragAngle.x : -5 + effectiveTiltX;
    const cubeRotation = `rotateX(${finalRotX}deg) rotateY(${finalRotY}deg)`;
    const modalContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `${member.name} Showcase Cube`,
        className: "fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8 bg-ink/80 backdrop-blur-md overflow-y-auto animate-fade-in select-none",
        onClick: (e)=>{
            if (e.target === e.currentTarget) onClose();
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative flex flex-col items-center my-auto w-full max-w-md py-6 sm:py-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full flex items-center justify-between mb-4 px-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel text-[11px] text-lime bg-ink px-3 py-1 rounded-full border-2 border-lime shadow-hard flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__["Compass"], {
                                            size: 13,
                                            className: "animate-spin-slow text-lime"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 199,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "3D CUBE INSPECTOR"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 200,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel text-[9px] text-cream hidden sm:inline",
                                    children: member.id
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 202,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-pink text-ink shadow-hard transition-transform active:scale-95 hover:-translate-y-0.5",
                            "aria-label": "Close cube inspector",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 18,
                                strokeWidth: 2.5
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 213,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 196,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-3 px-3 py-1 rounded-full border border-lime/40 bg-ink/90 text-lime font-mono text-[9px] font-bold flex items-center gap-1.5 shadow-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "h-1.5 w-1.5 rounded-full bg-lime animate-pulse"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "MOVE MOUSE OVER CUBE TO ROTATE • OPTIONS REMAIN STABLE"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 220,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 218,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: viewportRef,
                    onPointerDown: handlePointerDown,
                    onPointerMove: handlePointerMove,
                    onPointerUp: handlePointerUp,
                    onPointerCancel: handlePointerUp,
                    onMouseMove: handleMouseMove,
                    onMouseLeave: handleMouseLeave,
                    className: "perspective-1200 w-full flex items-center justify-center min-h-[450px] py-4 cursor-grab active:cursor-grabbing",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('preserve-3d relative', isDragging ? 'transition-none' : 'transition-transform duration-300 ease-out'),
                        style: {
                            width: '300px',
                            height: '410px',
                            transform: cubeRotation
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all', currentFace === 0 ? 'ring-3 ring-lime shadow-[0_0_20px_rgba(207,255,94,0.4)]' : ''),
                                style: {
                                    transform: 'translateZ(150px)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full",
                                                        children: member.id
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-ink bg-lime px-2 py-0.5 text-[9px] font-extrabold uppercase text-ink",
                                                        children: [
                                                            "FACE 1/",
                                                            maxFaces,
                                                            " • PROFILE"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 260,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 256,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 relative aspect-[4/5] h-44 w-36 mx-auto overflow-hidden rounded-[20px] border-2 border-ink bg-sky/30 shadow-hard-soft",
                                                children: [
                                                    !imgError && member.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: member.avatar,
                                                        alt: member.name,
                                                        onError: ()=>setImgError(true),
                                                        className: "h-full w-full object-cover pointer-events-none",
                                                        style: {
                                                            objectPosition: 'center 20%'
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 268,
                                                        columnNumber: 21
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "blob-indigo flex h-full w-full items-center justify-center p-4",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelHeart"], {
                                                            cell: "8px",
                                                            on: "#FFB5F8",
                                                            off: "#1714B0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                            lineNumber: 277,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 276,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "absolute bottom-2 right-2 rounded-full border border-ink bg-cream px-2 py-0.5 text-[8.5px] font-black uppercase text-ink shadow-[2px_2px_0_#000] max-w-[120px] truncate",
                                                        children: member.division
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 280,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 266,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "font-display text-lg sm:text-xl font-black uppercase leading-tight tracking-tight text-ink",
                                                        children: member.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 287,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-1.5 flex justify-center items-center gap-2",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "rounded-full border border-ink bg-pink/40 px-2.5 py-0.5 text-xs font-bold text-ink",
                                                            children: member.role
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                            lineNumber: 291,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 290,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-xs font-medium text-inkSoft",
                                                        children: member.program
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 286,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 255,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isFaculty ? 'Move right for Advisory →' : 'Move mouse to rotate faces'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 303,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                                cell: "3px",
                                                color: "#6663FD"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 304,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 302,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 246,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all', currentFace === 1 ? 'ring-3 ring-pink shadow-[0_0_20px_rgba(254,152,244,0.4)]' : ''),
                                style: {
                                    transform: 'rotateY(90deg) translateZ(150px)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full",
                                                        children: isFaculty ? 'FACULTY' : 'SDC CIT'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 320,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-ink bg-pink px-2 py-0.5 text-[9px] font-extrabold uppercase text-ink",
                                                        children: [
                                                            "FACE 2/",
                                                            maxFaces,
                                                            " • ",
                                                            isFaculty ? 'ADVISORY' : 'SOCIALS'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 323,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 319,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[9px] text-peri",
                                                        children: isFaculty ? 'STAFF ADVISOR' : 'GET IN TOUCH'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 329,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-1 font-display text-lg font-black uppercase tracking-tight text-ink",
                                                        children: member.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 332,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-0.5 text-xs font-bold text-inkSoft",
                                                        children: [
                                                            isFaculty ? 'Affiliation' : 'Division',
                                                            ": ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-peri uppercase",
                                                                children: member.division
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 336,
                                                                columnNumber: 63
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 335,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 328,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-4 space-y-2.5",
                                                children: member.socials.map((s)=>{
                                                    const isLinkedIn = s.label.toLowerCase().includes('linkedin');
                                                    const isInsta = s.label.toLowerCase().includes('instagram');
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: s.href,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('flex items-center justify-between rounded-[18px] border-2 border-ink p-3 card-hover shadow-hard-soft transition-transform', isLinkedIn ? 'bg-[#DFF1FF]' : isInsta ? 'bg-[#FFE6FB]' : 'bg-lime/30'),
                                                        onPointerDown: (e)=>e.stopPropagation(),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex h-8 w-8 items-center justify-center rounded-full border border-ink bg-cream",
                                                                        children: isLinkedIn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                            className: "h-3.5 w-3.5 text-ink",
                                                                            fill: "currentColor",
                                                                            viewBox: "0 0 24 24",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                                lineNumber: 361,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                            lineNumber: 360,
                                                                            columnNumber: 31
                                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                                                                            size: 14
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                            lineNumber: 364,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 358,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs font-black uppercase text-ink",
                                                                                children: s.label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                                lineNumber: 368,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-[10px] text-inkSoft truncate max-w-[170px]",
                                                                                children: s.href.replace(/^https?:\/\/(www\.)?/, '')
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                                lineNumber: 369,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 367,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 357,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                size: 13,
                                                                className: "text-ink shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 374,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, s.label, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 346,
                                                        columnNumber: 23
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 341,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 318,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isFaculty ? '← Move center for Profile' : '← Move left for Projects'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 383,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                                cell: "3px",
                                                color: "#FF98F4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 384,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 382,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 309,
                                columnNumber: 13
                            }, this),
                            !isFaculty && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('absolute inset-0 rounded-[30px] border-[3px] border-ink bg-cream p-5 shadow-hard backface-hidden flex flex-col justify-between overflow-hidden transition-all', currentFace === 2 ? 'ring-3 ring-peri shadow-[0_0_20px_rgba(111,33,173,0.4)]' : ''),
                                style: {
                                    transform: 'rotateY(-90deg) translateZ(150px)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[8.5px] text-inkSoft/80 bg-creamDeep border border-ink px-2 py-0.5 rounded-full",
                                                        children: "BUILDS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-ink bg-peri text-cream px-2 py-0.5 text-[9px] font-extrabold uppercase",
                                                        children: "FACE 3/3 • PROJECTS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 404,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 400,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pixel text-[9px] text-lime bg-ink px-2 py-0.5 rounded",
                                                        children: "CONTRIBUTIONS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 410,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-1 font-display text-lg font-black uppercase tracking-tight text-ink",
                                                        children: "Projects & Sprints"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 413,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 409,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 space-y-2.5",
                                                children: projects.map((p, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-[16px] border-2 border-ink bg-creamDeep p-3 shadow-hard-soft",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-between gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                        className: "font-display text-xs font-black uppercase text-ink",
                                                                        children: p.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 426,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "pixel text-[7.5px] rounded-full border border-ink bg-lime px-2 py-0.5 text-ink shrink-0",
                                                                        children: p.tag
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                        lineNumber: 429,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 425,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-[11px] text-inkSoft leading-relaxed",
                                                                children: p.description
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                                lineNumber: 433,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, idx, true, {
                                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                        lineNumber: 421,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 419,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 399,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-ink/20 pt-2.5 flex items-center justify-between text-xs text-peri font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Move center for Profile →"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 443,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                                cell: "3px",
                                                color: "#6663FD"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                lineNumber: 444,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 442,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                lineNumber: 390,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                        lineNumber: 234,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 224,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-options-panel": "true",
                    onMouseEnter: ()=>{
                        setIsHoveringOptions(true);
                        setMouseTilt({
                            x: 0,
                            y: 0
                        });
                    },
                    onMouseMove: (e)=>{
                        e.stopPropagation();
                        if (!isHoveringOptions) setIsHoveringOptions(true);
                        if (mouseTilt.x !== 0 || mouseTilt.y !== 0) setMouseTilt({
                            x: 0,
                            y: 0
                        });
                    },
                    onMouseLeave: ()=>{
                        setIsHoveringOptions(false);
                    },
                    className: "mt-6 sm:mt-10 flex flex-col items-center gap-3 w-full pb-2 relative z-30",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>{
                                        const prev = (currentFace - 1 + maxFaces) % maxFaces;
                                        handleSelectFaceManual(prev);
                                    },
                                    className: "flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard transition-transform active:scale-90 hover:bg-lime",
                                    "aria-label": "Previous cube face",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                        size: 18,
                                        strokeWidth: 2.5
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 479,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 470,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1 rounded-full border-2 border-ink bg-cream p-1 shadow-hard",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleSelectFaceManual(0),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all', currentFace === 0 ? 'bg-lime text-ink shadow-[2px_2px_0_#000]' : 'text-ink hover:text-peri'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 493,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Profile"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 494,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 483,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleSelectFaceManual(1),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all', currentFace === 1 ? 'bg-pink text-ink shadow-[2px_2px_0_#000]' : 'text-ink hover:text-peri'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 507,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: isFaculty ? 'Advisory' : 'Socials'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 508,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 497,
                                            columnNumber: 15
                                        }, this),
                                        !isFaculty && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleSelectFaceManual(2),
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase transition-all', currentFace === 2 ? 'bg-peri text-cream shadow-[2px_2px_0_#000]' : 'text-ink hover:text-peri'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$git$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderGit2$3e$__["FolderGit2"], {
                                                    size: 12
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 522,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Projects"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                                    lineNumber: 523,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                            lineNumber: 512,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 482,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>{
                                        const next = (currentFace + 1) % maxFaces;
                                        handleSelectFaceManual(next);
                                    },
                                    className: "flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard transition-transform active:scale-90 hover:bg-lime",
                                    "aria-label": "Next cube face",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 18,
                                        strokeWidth: 2.5
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                        lineNumber: 537,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                                    lineNumber: 528,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 469,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "pixel text-[8.5px] text-cream/90 text-center",
                            children: isFaculty ? 'CLICK BUTTONS OR MOVE OVER CUBE TO ROTATE' : 'CLICK TABS TO LOCK FACE • MOVE OVER CUBE TO TILT'
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                            lineNumber: 541,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
                    lineNumber: 453,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
            lineNumber: 194,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/MemberCubeModal.tsx",
        lineNumber: 185,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createPortal"])(modalContent, document.body);
}
const __TURBOPACK__default__export__ = MemberCubeModal;
}),
"[project]/src/components/ui/MemberLanyardCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemberLanyardCard",
    ()=>MemberLanyardCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const sdcLogoUrl = '/images/logo.png';
// Division → accent color mapping (matching the SDC design system)
const DIVISION_COLORS = {
    'Staff Advisors': {
        bg: '#6F21AD',
        text: '#FFFFFF',
        accent: '#BA10C0'
    },
    'Chief Architects': {
        bg: '#09090B',
        text: '#CFFF5E',
        accent: '#CFFF5E'
    },
    'Executive Directors': {
        bg: '#00D2FF',
        text: '#09090B',
        accent: '#09090B'
    },
    'Associate Directors': {
        bg: '#3633CE',
        text: '#FFFFFF',
        accent: '#AEADFF'
    },
    'Treasurers': {
        bg: '#CFFF5E',
        text: '#09090B',
        accent: '#09090B'
    },
    'External Affairs Lead': {
        bg: '#BA10C0',
        text: '#FFFFFF',
        accent: '#FFB5F8'
    },
    'Heads of Technical Management': {
        bg: '#09090B',
        text: '#00D2FF',
        accent: '#00D2FF'
    },
    'Technical Consultants': {
        bg: '#1E293B',
        text: '#00D2FF',
        accent: '#00D2FF'
    },
    'Head of Public Relations': {
        bg: '#FFB5F8',
        text: '#09090B',
        accent: '#BA10C0'
    },
    'The Public Relations Team': {
        bg: '#FFB5F8',
        text: '#09090B',
        accent: '#BA10C0'
    },
    'Head of Design': {
        bg: '#FE98F4',
        text: '#09090B',
        accent: '#6F21AD'
    },
    'Designers': {
        bg: '#FE98F4',
        text: '#09090B',
        accent: '#6F21AD'
    },
    'Head of Program Management': {
        bg: '#ABDAFC',
        text: '#09090B',
        accent: '#3633CE'
    },
    'The Program Managers': {
        bg: '#ABDAFC',
        text: '#09090B',
        accent: '#3633CE'
    }
};
const DEFAULT_COLORS = {
    bg: '#09090B',
    text: '#CFFF5E',
    accent: '#CFFF5E'
};
function getColors(division) {
    return DIVISION_COLORS[division] || DEFAULT_COLORS;
}
/**
 * Draws a member's ID card face onto a canvas and returns a data URL.
 */ function drawMemberCard(canvas, member, avatarImg, logoImg, side) {
    const W = 400;
    const H = 560;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    const colors = getColors(member.division);
    // Background
    ctx.fillStyle = '#F5F0E8'; // cream
    ctx.fillRect(0, 0, W, H);
    // Top accent bar
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, 12);
    if (side === 'front') {
        const photoH = 420;
        // Avatar full bleed for the top portion
        if (avatarImg) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, W, photoH);
            ctx.clip();
            // cover fit
            const scale = Math.max(W / avatarImg.width, photoH / avatarImg.height);
            const sw = avatarImg.width * scale;
            const sh = avatarImg.height * scale;
            ctx.drawImage(avatarImg, (W - sw) / 2, (photoH - sh) / 2 - sh * 0.05, sw, sh);
            ctx.restore();
            // Gradient to blend into the bottom section
            const grad = ctx.createLinearGradient(0, photoH - 80, 0, photoH);
            grad.addColorStop(0, 'rgba(245,240,232,0)');
            grad.addColorStop(1, '#F5F0E8');
            ctx.fillStyle = grad;
            ctx.fillRect(0, photoH - 80, W, 80);
        } else {
            ctx.fillStyle = '#E2E8F0';
            ctx.fillRect(0, 0, W, photoH);
        }
        // SDC logo + header pill
        if (logoImg) {
            ctx.drawImage(logoImg, 20, 24, 32, 32);
        }
        ctx.fillStyle = 'rgba(245, 240, 232, 0.9)';
        roundRect(ctx, 60, 24, 250, 32, 16);
        ctx.fill();
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 10px monospace';
        ctx.textBaseline = 'top';
        ctx.fillText('STUDENT DEVELOPERS CELL', 72, 30);
        ctx.fillStyle = '#64748B';
        ctx.font = '9px monospace';
        ctx.fillText('CIT // 2025-2026', 72, 42);
        // Division badge
        ctx.fillStyle = colors.bg;
        const badgeText = member.division.toUpperCase();
        ctx.font = 'bold 11px monospace';
        const badgeW = ctx.measureText(badgeText).width + 24;
        roundRect(ctx, 20, photoH - 30, badgeW, 24, 12);
        ctx.fill();
        ctx.fillStyle = colors.text;
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, 32, photoH - 18);
        // Member Details
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 26px sans-serif';
        ctx.textBaseline = 'top';
        ctx.fillText(member.name, 24, photoH + 10);
        ctx.fillStyle = colors.accent === '#09090B' ? '#3633CE' : colors.bg;
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(member.role, 24, photoH + 42);
        ctx.fillStyle = '#64748B';
        ctx.font = '12px sans-serif';
        ctx.fillText(member.program, 24, photoH + 62);
        // ID text
        ctx.fillStyle = '#94A3B8';
        ctx.font = '10px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(member.id.toUpperCase(), W - 24, photoH + 64);
        ctx.textAlign = 'left';
        // Footer
        ctx.fillStyle = colors.bg;
        ctx.fillRect(0, H - 32, W, 32);
        ctx.fillStyle = colors.text;
        ctx.font = 'bold 10px monospace';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPEN SOURCE & INNOVATION', 24, H - 16);
        // Accent dot
        ctx.fillStyle = '#CFFF5E';
        ctx.beginPath();
        ctx.arc(W - 24, H - 16, 4, 0, Math.PI * 2);
        ctx.fill();
    } else {
        // BACK SIDE
        // SDC logo centered
        if (logoImg) {
            ctx.drawImage(logoImg, W / 2 - 40, 60, 80, 80);
        }
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('Student Developers Cell', W / 2, 160);
        ctx.fillStyle = '#64748B';
        ctx.font = '11px sans-serif';
        ctx.fillText('Coimbatore Institute of Technology', W / 2, 184);
        // Separator
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(80, 210);
        ctx.lineTo(W - 80, 210);
        ctx.stroke();
        // Tagline
        ctx.fillStyle = '#09090B';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('From Restlessness To A System.', W / 2, 226);
        // Build loop steps
        ctx.textAlign = 'left';
        ctx.font = '11px sans-serif';
        ctx.fillStyle = '#09090B';
        const steps = [
            '01  LEARN — Zero-fluff fundamentals',
            '02  BUILD — Ship working code',
            '03  REVIEW — Honest peer critique',
            '04  SHOWCASE — Public demo proof'
        ];
        steps.forEach((step, i)=>{
            ctx.fillText(step, 40, 268 + i * 28);
        });
        // Member info
        ctx.textAlign = 'center';
        ctx.fillStyle = '#64748B';
        ctx.font = '10px monospace';
        ctx.fillText(member.name.toUpperCase(), W / 2, 400);
        ctx.fillText(member.division.toUpperCase(), W / 2, 418);
        // Footer
        ctx.fillStyle = colors.bg;
        ctx.fillRect(0, H - 44, W, 44);
        ctx.fillStyle = colors.text;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPEN SOURCE & TECHNOLOGY BUILDERS', W / 2, H - 22);
    }
    return canvas.toDataURL('image/png');
}
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}
// Strap color per division
const STRAP_COLORS = {
    'Staff Advisors': '#6F21AD',
    'Chief Architects': '#09090B',
    'Executive Directors': '#0891B2',
    'Associate Directors': '#3633CE',
    'Treasurers': '#65A30D',
    'External Affairs Lead': '#BA10C0',
    'Heads of Technical Management': '#09090B',
    'Technical Consultants': '#1E293B',
    'Head of Public Relations': '#DB2777',
    'The Public Relations Team': '#DB2777',
    'Head of Design': '#A21CAF',
    'Designers': '#A21CAF',
    'Head of Program Management': '#2563EB',
    'The Program Managers': '#2563EB'
};
function MemberLanyardCard({ member, onClick }) {
    const [frontUrl, setFrontUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [backUrl, setBackUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [inView, setInView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Intersection observer — only draw canvas when card enters viewport
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const observer = new IntersectionObserver((entries)=>{
            setInView(entries[0].isIntersecting);
        }, {
            rootMargin: '300px'
        });
        if (containerRef.current) observer.observe(containerRef.current);
        return ()=>observer.disconnect();
    }, []);
    // Canvas draw — runs once when in view
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!inView || frontUrl) return; // skip if already drawn
        if (!canvasRef.current) {
            canvasRef.current = document.createElement('canvas');
        }
        const canvas = canvasRef.current;
        const avatarPromise = member.avatar ? new Promise((resolve)=>{
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = ()=>resolve(img);
            img.onerror = ()=>{
                const imgNoCors = new Image();
                imgNoCors.onload = ()=>resolve(imgNoCors);
                imgNoCors.onerror = ()=>resolve(null);
                imgNoCors.src = member.avatar;
            };
            img.src = member.avatar;
        }) : Promise.resolve(null);
        const logoPromise = new Promise((resolve)=>{
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = ()=>resolve(img);
            img.onerror = ()=>resolve(null);
            img.src = sdcLogoUrl;
        });
        Promise.all([
            avatarPromise,
            logoPromise
        ]).then(([avatarImg, logoImg])=>{
            try {
                const front = drawMemberCard(canvas, member, avatarImg, logoImg, 'front');
                const back = drawMemberCard(canvas, member, avatarImg, logoImg, 'back');
                setFrontUrl(front);
                setBackUrl(back);
            } catch  {
                // Tainted canvas (CORS) — fall back to no avatar
                setFrontUrl(drawMemberCard(canvas, member, null, logoImg, 'front'));
                setBackUrl(drawMemberCard(canvas, member, null, logoImg, 'back'));
            }
        });
    }, [
        member,
        inView,
        frontUrl
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        onClick: onClick,
        className: "group cursor-pointer relative rounded-2xl border-2 border-ink bg-ink/5 shadow-hard-soft hover:shadow-hard transition-all overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: '100%',
                    height: 400,
                    perspective: '1000px'
                },
                className: "relative",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        width: '100%',
                        height: '100%',
                        transformStyle: 'preserve-3d',
                        transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)'
                    },
                    className: "relative group-hover:[transform:rotateY(180deg)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                backfaceVisibility: 'hidden',
                                WebkitBackfaceVisibility: 'hidden'
                            },
                            className: "absolute inset-0 flex items-center justify-center p-5",
                            children: frontUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: frontUrl,
                                alt: `${member.name} ID Card`,
                                loading: "lazy",
                                className: "max-h-full max-w-full rounded-[14px] border-2 border-ink shadow-hard object-contain"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                lineNumber: 342,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-center gap-3 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-16 w-16 rounded-full border-2 border-ink bg-creamDeep animate-pulse"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                        lineNumber: 350,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pixel text-[9px] text-ink/40",
                                        children: "LOADING..."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                        lineNumber: 351,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                lineNumber: 349,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                            lineNumber: 337,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                backfaceVisibility: 'hidden',
                                WebkitBackfaceVisibility: 'hidden',
                                transform: 'rotateY(180deg)'
                            },
                            className: "absolute inset-0 flex items-center justify-center p-5",
                            children: backUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: backUrl,
                                alt: `${member.name} ID Card Back`,
                                loading: "lazy",
                                className: "max-h-full max-w-full rounded-[14px] border-2 border-ink shadow-hard object-contain"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                                lineNumber: 366,
                                columnNumber: 15
                            }, this) : null
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                            lineNumber: 357,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                    lineNumber: 327,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                lineNumber: 323,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-cream px-3 py-2.5 border-t-2 border-ink",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-display text-sm font-black uppercase tracking-tight text-ink group-hover:text-peri transition-colors leading-snug line-clamp-1",
                        children: member.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 379,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-xs font-bold text-peri line-clamp-1",
                        children: member.role
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 382,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-[10px] font-medium text-inkSoft line-clamp-1",
                        children: member.division
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                        lineNumber: 383,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
                lineNumber: 378,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/MemberLanyardCard.tsx",
        lineNumber: 317,
        columnNumber: 5
    }, this);
}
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
"[project]/src/data/teamData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SDC_TEAM",
    ()=>SDC_TEAM,
    "getMemberAvatar",
    ()=>getMemberAvatar,
    "getMemberProjects",
    ()=>getMemberProjects,
    "isFacultyMember",
    ()=>isFacultyMember
]);
// Vite eager glob to bundle all local images from src/images
const localImageSlugs = new Set([
    "aakash-balasubramani",
    "aakash-blog",
    "adhidev-blog",
    "adhidev-s",
    "adhiya-rangaraj",
    "ananthika-blog",
    "ananthika-c",
    "ashwanth-s",
    "ashwina-jayakrishnan",
    "bhuvanesh-a",
    "bhuvanesh-blog",
    "charan-sekar",
    "dharshini-blog",
    "dharshini-s",
    "docker_blog",
    "dr-d-k-kavitha",
    "dr-k-e-hemapriya",
    "dr-r-sudha-muthusamy",
    "harish-blog",
    "harish-raja-r",
    "hayakreev-raja",
    "janani-blog",
    "janani-sree",
    "jeydarsana-j",
    "kalaiselvan-k",
    "keerthana-blog",
    "keerthana-venkatachalam",
    "lakshana-ramesh",
    "lathikka-blog",
    "lathikka-ma",
    "madhumitha-n",
    "nesika-saravanan",
    "nikhil-s-s",
    "nithish-venkat",
    "rithika-m",
    "rochana-r",
    "saadhia-h",
    "samiksha-muthukumar",
    "sdc-3d-flow-ribbon",
    "shane-israel",
    "shri-sundaram",
    "team-1",
    "team-2",
    "theebikasri-jagadees",
    "vijayaganth-blog",
    "vijayaganth-kathiresan"
]);
function getMemberAvatar(slug, fallbackUrl) {
    if (localImageSlugs.has(slug)) {
        return `/images/${slug}.jpg`;
    }
    return fallbackUrl || '';
}
function isFacultyMember(member) {
    return member.division === 'Faculty' || member.division === 'Staff Advisors' || Boolean(member.noIdCard);
}
function getMemberProjects(member) {
    // Faculty never have projects
    if (isFacultyMember(member)) {
        return [];
    }
    if (member.projects && member.projects.length > 0) {
        return member.projects;
    }
    const d = member.division.toLowerCase();
    if (d.includes('executive') || d.includes('treasurer')) {
        return [
            {
                title: 'Speed Coding 2026 Engine',
                tag: 'Initiative',
                description: 'Engineered the 9-minute pairing match algorithm and campus-wide event coordination framework.'
            },
            {
                title: 'CIT Campus Tech Ecosystem',
                tag: 'Strategy',
                description: 'Fostered inter-departmental collaborations with 200+ active student developers across CIT.'
            }
        ];
    }
    if (d.includes('technical') || d.includes('architect')) {
        return [
            {
                title: 'SDC Core Platform',
                tag: 'Full-Stack',
                description: 'Architected real-time terminal challenge runner and pairing queues using TypeScript & Vite.'
            },
            {
                title: 'CIT Open Source Scaffold',
                tag: 'DevOps',
                description: 'Automated CI/CD pipelines, containerized sandbox testing, and template repositories for new joiners.'
            }
        ];
    }
    if (d.includes('design')) {
        return [
            {
                title: 'SDC Design System 2.0',
                tag: 'Design System',
                description: 'Crafted the neo-brutalist poster aesthetic, custom pixel art blueprints, and typography guidelines.'
            },
            {
                title: 'Interactive Zine & Social Assets',
                tag: 'UI/UX',
                description: 'Produced retro terminal sticker packs, event countdown visuals, and member showcase badges.'
            }
        ];
    }
    if (d.includes('public relations') || d.includes('external')) {
        return [
            {
                title: 'Build in Public Dispatch',
                tag: 'Campaign',
                description: 'Spotlighting member projects, hackathon victories, and community build stories on LinkedIn & GitHub.'
            },
            {
                title: 'Industry Speaker Keynotes',
                tag: 'Outreach',
                description: 'Curated technical talk series featuring alumni engineers from top tech companies.'
            }
        ];
    }
    if (d.includes('program')) {
        return [
            {
                title: '24-Hour Build Sprint Logistics',
                tag: 'Hackathon',
                description: 'Structured hackathon problem tracks, live mentor matching, and submission review pipelines.'
            },
            {
                title: 'Speed Pairing Tournament Tracker',
                tag: 'Operations',
                description: 'Live scoreboard and schedule management tool used during Friday night sessions.'
            }
        ];
    }
    return [
        {
            title: 'Community Open Source Sprint',
            tag: 'Ship',
            description: 'Coordinated weekly sprint review sessions and shared peer debugging workspaces.'
        }
    ];
}
const SDC_TEAM = [
    {
        id: 'SDC-25-26-001',
        slug: 'theebikasri-jagadees',
        name: 'Theebikasri Jagadees',
        role: 'Executive Director',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Executive Directors',
        avatar: getMemberAvatar('theebikasri-jagadees', 'https://lh3.googleusercontent.com/d/11ptnl9KQ8kYWt69IprD6NfToQKdeZ_GH=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/theebikasri-jagadees-b6b597321'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/theebikasri.j'
            }
        ]
    },
    {
        id: 'SDC-25-26-002',
        slug: 'shane-israel',
        name: 'Shane Israel',
        role: 'Executive Director',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Executive Directors',
        avatar: getMemberAvatar('shane-israel', 'https://lh3.googleusercontent.com/d/1Zxk0cJxMs5nx4L-NeNB0uwBBj7QYjOPJ=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/shane-israel/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_shane__israel_lh44_/'
            }
        ]
    },
    {
        id: 'SDC-25-26-003',
        slug: 'madhumitha-n',
        name: 'Madhumitha N',
        role: 'Chief Architect',
        program: 'MSc AI&ML, 4th Yr',
        division: 'Chief Architects',
        avatar: getMemberAvatar('madhumitha-n', 'https://sdccit.vercel.app/assets/img/members25-26/MADHUMITHA.jpg'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/madhumitha-n-2526362a6'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.madhu._n'
            }
        ]
    },
    {
        id: 'SDC-25-26-004',
        slug: 'nikhil-s-s',
        name: 'Nikhil S S',
        role: 'Chief Architect',
        program: 'BE ECE, 4th Yr',
        division: 'Chief Architects',
        avatar: getMemberAvatar('nikhil-s-s', 'https://sdccit.vercel.app/assets/img/members25-26/Nikhil.jpg'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/nikhil-s-s-2005official'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/nikhil._.s.s'
            }
        ]
    },
    {
        id: 'SDC-25-26-005',
        slug: 'jeydarsana-j',
        name: 'Jeydarsana J',
        role: 'Associate Director',
        program: 'MSc DCS, 3rd Yr',
        division: 'Associate Directors',
        avatar: getMemberAvatar('jeydarsana-j', 'https://lh3.googleusercontent.com/d/1vjGPIeSZOl4Q-APdAbkQxSS5vo5obCCt=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/jeydarsana-j-994505329'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/__jd___06'
            }
        ]
    },
    {
        id: 'SDC-25-26-006',
        slug: 'kalaiselvan-k',
        name: 'Kalaiselvan K',
        role: 'Associate Director',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Associate Directors',
        avatar: getMemberAvatar('kalaiselvan-k', 'https://lh3.googleusercontent.com/d/1WjcNKoYHHGtD-7sY2mNrpzCAdSEiq-Hh=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/kalaiselvan-k-3871912a7'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/k_kalaiselvan_'
            }
        ]
    },
    {
        id: 'SDC-25-26-007',
        slug: 'nesika-saravanan',
        name: 'Nesika Saravanan',
        role: 'Treasurer',
        program: 'MSc SS, 3rd Yr',
        division: 'Treasurers',
        avatar: getMemberAvatar('nesika-saravanan', 'https://lh3.googleusercontent.com/d/133GGALqIbZOwcjSMJbjkg9IfQ90Ovdaz=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/nesika-saravanan-261981339'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/__.nesika.__'
            }
        ]
    },
    {
        id: 'SDC-25-26-008',
        slug: 'nithish-venkat',
        name: 'Nithish Venkat',
        role: 'Treasurer',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Treasurers',
        avatar: getMemberAvatar('nithish-venkat', 'https://lh3.googleusercontent.com/d/1kGRbGLHTDO1W3hxIXILfNOxIrqcgnArf=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/nithish-venkat-4756442b4'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/freak.nx4'
            }
        ]
    },
    {
        id: 'SDC-25-26-009',
        slug: 'lakshana-ramesh',
        name: 'Lakshana Ramesh',
        role: 'External Affairs',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'External Affairs Lead',
        avatar: getMemberAvatar('lakshana-ramesh', 'https://lh3.googleusercontent.com/d/1nYLQjlJe4Tev3ciy22j-lvFMfFtCmOKy=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/lakshana-ramesh-04b84b320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_lakshana_ramesh06'
            }
        ]
    },
    {
        id: 'SDC-25-26-010',
        slug: 'ananthika-c',
        name: 'Ananthika C.',
        role: 'Technical Management Lead',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Heads of Technical Management',
        avatar: getMemberAvatar('ananthika-c', 'https://lh3.googleusercontent.com/d/10W1kn1dg0gd0nG1Kt34gooKj73gPZ_vh=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/ananthika-c-7996a3320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/antarcticx._'
            }
        ]
    },
    {
        id: 'SDC-25-26-011',
        slug: 'harish-raja-r',
        name: 'Harish Raja R',
        role: 'Technical Management Lead',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Heads of Technical Management',
        avatar: getMemberAvatar('harish-raja-r', 'https://lh3.googleusercontent.com/d/1ym0614ueasHHI-2fLJVYgEbVZ-GTTJ0A=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/harish-raja-r'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/harish.weirdo'
            }
        ]
    },
    {
        id: 'SDC-25-26-012',
        slug: 'vijayaganth-kathiresan',
        name: 'Vijayaganth Kathiresan',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('vijayaganth-kathiresan', 'https://lh3.googleusercontent.com/d/1PEvoFauuIN8v5thTEoVx6WFyhBrfq7z7=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/vijayaganth-k-verified-b20406375'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-013',
        slug: 'shri-sundaram',
        name: 'Shri Sundaram',
        role: 'Technical Consultant',
        program: 'BE ECE, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('shri-sundaram', 'https://lh3.googleusercontent.com/d/1zQ34kIGpXhiesWgD989lNm35Q4VVHnAZ=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://linkedin.com/in/shri-sundaram-2b2bb5383'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-014',
        slug: 'hayakreev-raja',
        name: 'Hayakreev Raja',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('hayakreev-raja', 'https://lh3.googleusercontent.com/d/16XWeK4HalQzaU8A6aExqSRB-sg8yN41i=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/hayakreev-raja-a54508395'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/hayak_015'
            }
        ]
    },
    {
        id: 'SDC-25-26-015',
        slug: 'adhidev-s',
        name: 'Adhidev S',
        role: 'Technical Consultant',
        program: 'MSc SS, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('adhidev-s', 'https://lh3.googleusercontent.com/d/1jZu6GHYhguXZRFwET-uI9ld02Ujc9pfE=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/sdc-cit/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/adhidev_02'
            }
        ]
    },
    {
        id: 'SDC-25-26-016',
        slug: 'bhuvanesh-a',
        name: 'Bhuvanesh A',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('bhuvanesh-a', 'https://lh3.googleusercontent.com/d/11aJ_Z7gMlL-7bvqR8NnS_X98-YxKiLSH=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/bhuvanesh-a-16321b320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.bhuvanesh._10_'
            }
        ]
    },
    {
        id: 'SDC-25-26-017',
        slug: 'dharshini-s',
        name: 'Dharshini S',
        role: 'Technical Consultant',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Technical Consultants',
        avatar: getMemberAvatar('dharshini-s', 'https://lh3.googleusercontent.com/d/1GIZzw-tqlZETR2hxdCWJ9fF8_xt-QuAV=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/dharshini-s-526a52375'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_d.h.a.r.s.h.in.i_'
            }
        ]
    },
    {
        id: 'SDC-25-26-018',
        slug: 'adhiya-rangaraj',
        name: 'Adhiya Rangaraj',
        role: 'Head of Public Relations',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Head of Public Relations',
        avatar: getMemberAvatar('adhiya-rangaraj', 'https://lh3.googleusercontent.com/d/1zkbqcBzfJXBC3H1IbQuwLoaUuozA2qDW=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/adhiya-rangaraj-a3429a302/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-019',
        slug: 'saadhia-h',
        name: 'Saadhia H',
        role: 'Public Relations Team',
        program: 'BE CSE, 2nd Yr',
        division: 'The Public Relations Team',
        avatar: getMemberAvatar('saadhia-h', 'https://lh3.googleusercontent.com/d/1Cnqfrxe5NkxwfKmQbZyJqRklaJbfqfhY=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/saadhia-h-1b5990384'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/sdc_cit/'
            }
        ]
    },
    {
        id: 'SDC-25-26-020',
        slug: 'ashwanth-s',
        name: 'Ashwanth S',
        role: 'Public Relations Team',
        program: 'BE CSE, 2nd Yr',
        division: 'The Public Relations Team',
        avatar: getMemberAvatar('ashwanth-s', 'https://lh3.googleusercontent.com/d/1IYpiMI33XI350n6fOJk-Np5TADHo2sr3=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/ashwanth-s-3ab75737a'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/ashwanth7704'
            }
        ]
    },
    {
        id: 'SDC-25-26-021',
        slug: 'ashwina-jayakrishnan',
        name: 'Ashwina Jayakrishnan',
        role: 'Public Relations Team',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'The Public Relations Team',
        avatar: getMemberAvatar('ashwina-jayakrishnan', 'https://lh3.googleusercontent.com/d/1fJH3mzkRuXOPYmI5Fb1Gch3qM-mo0u6r=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/ashwina-jayakrishnan-00b783355'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/ashhwee_.__'
            }
        ]
    },
    {
        id: 'SDC-25-26-022',
        slug: 'samiksha-muthukumar',
        name: 'Samiksha Muthukumar',
        role: 'Head of Design',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'Head of Design',
        avatar: getMemberAvatar('samiksha-muthukumar', 'https://lh3.googleusercontent.com/d/1qIuNry87uZpu3e_Gmvc9n4xuXaxLgLYG=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/samiksha-muthukumar-499b60320/'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/unique__grl__25/'
            }
        ]
    },
    {
        id: 'SDC-25-26-023',
        slug: 'rochana-r',
        name: 'Rochana R',
        role: 'Designer',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Designers',
        avatar: getMemberAvatar('rochana-r', 'https://lh3.googleusercontent.com/d/10_br9f425vV6QRvaBTn3OXJvHT0yWRnw=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/rochana-r-419a8b388'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.sugarrrr'
            }
        ]
    },
    {
        id: 'SDC-25-26-024',
        slug: 'charan-sekar',
        name: 'Charan Sekar',
        role: 'Designer',
        program: 'MSc DS, 2nd Yr',
        division: 'Designers',
        avatar: getMemberAvatar('charan-sekar', 'https://lh3.googleusercontent.com/d/1cs0rVSCNSXHSGefBsCWjQDMakJTpVg45=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/charan-sekar-4670a0381'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/l_cy_offl'
            }
        ]
    },
    {
        id: 'SDC-25-26-025',
        slug: 'rithika-m',
        name: 'Rithika M',
        role: 'Designer',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'Designers',
        avatar: getMemberAvatar('rithika-m', 'https://lh3.googleusercontent.com/d/1qwdAmjPaQaN_NT9BUT7XQlw4-51pzcuv=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/rithika-m-a797783bb'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/rithikamohan_'
            }
        ]
    },
    {
        id: 'SDC-25-26-026',
        slug: 'lathikka-ma',
        name: 'Lathikka MA',
        role: 'Program Management Lead',
        program: 'MSc DS, 3rd Yr',
        division: 'Head of Program Management',
        avatar: getMemberAvatar('lathikka-ma', 'https://lh3.googleusercontent.com/d/1c0aNqgU7yh3rXeaRGMxNtsqilW2rqKY7=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/lathikka-ma-cit'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/lathikkkaa'
            }
        ]
    },
    {
        id: 'SDC-25-26-027',
        slug: 'janani-sree',
        name: 'Janani Sree',
        role: 'Program Manager',
        program: 'MSc AI&ML, 2nd Yr',
        division: 'The Program Managers',
        avatar: getMemberAvatar('janani-sree', 'https://lh3.googleusercontent.com/d/1fU5aTdG5YEvr58z7z4ZrXVTo2wpFEy6v=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/janani-sree-6a6491372'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/jananisreep'
            }
        ]
    },
    {
        id: 'SDC-25-26-028',
        slug: 'aakash-balasubramani',
        name: 'Aakash Balasubramani',
        role: 'Program Manager',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'The Program Managers',
        avatar: getMemberAvatar('aakash-balasubramani', 'https://lh3.googleusercontent.com/d/1jCzDOgGM2SKch3ypjJT4Oo3NH-Xqvfqu=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/aakash-balasubramani-994b47320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.aakash.b._'
            }
        ]
    },
    {
        id: 'SDC-25-26-029',
        slug: 'keerthana-venkatachalam',
        name: 'Keerthana Venkatachalam',
        role: 'Program Manager',
        program: 'MSc AI&ML, 3rd Yr',
        division: 'The Program Managers',
        avatar: getMemberAvatar('keerthana-venkatachalam', 'https://lh3.googleusercontent.com/d/1YFtp8tx--dBy2QGpO78Hhf-ZQYPbUn-3=w1000'),
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/keerthana-venkatachalam-340394320'
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/_.keerthh.__'
            }
        ]
    },
    {
        id: 'SDC-25-26-030',
        slug: 'dr-d-k-kavitha',
        name: 'Dr D.K. Kavitha',
        role: 'Staff Advisor',
        program: 'CIT Faculty',
        division: 'Staff Advisors',
        avatar: getMemberAvatar('dr-d-k-kavitha', 'https://lh3.googleusercontent.com/d/1ANBuN1TqFKojC5ofZhutTpXsXrlO569z=w1000'),
        noIdCard: true,
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20D.K.%20Kavitha%20CIT%20Coimbatore'
            },
            {
                label: 'CIT Profile',
                href: 'https://cit.edu.in/faculty/dr-d-kavitha'
            }
        ]
    },
    {
        id: 'SDC-25-26-031',
        slug: 'dr-r-sudha-muthusamy',
        name: 'Dr R. Sudha Muthusamy',
        role: 'Staff Advisor',
        program: 'CIT Faculty',
        division: 'Staff Advisors',
        avatar: getMemberAvatar('dr-r-sudha-muthusamy', 'https://lh3.googleusercontent.com/d/1E5ODHmwA7xNL3lp3u79jWj2qeFIMpjrk=w1000'),
        noIdCard: true,
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20R.%20Sudha%20Muthusamy%20CIT%20Coimbatore'
            },
            {
                label: 'CIT Profile',
                href: 'https://cit.edu.in/faculty/dr-r-sudha-muthusamy-430'
            }
        ]
    },
    {
        id: 'SDC-25-26-032',
        slug: 'dr-k-e-hemapriya',
        name: 'Dr K. E. Hemapriya',
        role: 'Staff Advisor',
        program: 'CIT Faculty',
        division: 'Staff Advisors',
        avatar: getMemberAvatar('dr-k-e-hemapriya', 'https://lh3.googleusercontent.com/d/1zGWRWjZ8yoIU5kvJcN8n0GYcZs7uG8C8=w1000'),
        noIdCard: true,
        socials: [
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20K.%20E.%20Hemapriya%20CIT%20Coimbatore'
            },
            {
                label: 'CIT Profile',
                href: 'https://cit.edu.in/faculty/dr-k-e-hemapriya'
            }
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
"[project]/src/page-components/TeamPage.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TeamPage",
    ()=>TeamPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/PixelArt.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberCubeModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/MemberCubeModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberLanyardCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/MemberLanyardCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useScrollReveal$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useScrollReveal.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/NavigationContext.tsx [app-ssr] (ecmascript)");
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
const sdcLogo = '/images/logo.png';
// Division order: Faculty first, then Chief Architects, then Executive Directors, then follow existing order
const ORDERED_DIVISIONS = [
    'Staff Advisors',
    'Chief Architects',
    'Executive Directors',
    'Associate Directors',
    'Treasurers',
    'External Affairs Lead',
    'Heads of Technical Management',
    'Technical Consultants',
    'Head of Public Relations',
    'The Public Relations Team',
    'Head of Design',
    'Designers',
    'Head of Program Management',
    'The Program Managers'
];
const FILTER_CATEGORIES = [
    {
        id: 'All',
        label: 'All'
    },
    {
        id: 'Staff Advisors',
        label: 'Faculty',
        matches: [
            'Staff Advisors'
        ]
    },
    {
        id: 'Chief Architects',
        label: 'Chief Architects',
        matches: [
            'Chief Architects'
        ]
    },
    {
        id: 'Directors',
        label: 'Directors',
        matches: [
            'Executive Directors',
            'Associate Directors'
        ]
    },
    {
        id: 'Treasurer',
        label: 'Treasurer',
        matches: [
            'Treasurers'
        ]
    },
    {
        id: 'Technical',
        label: 'Technical',
        matches: [
            'Heads of Technical Management',
            'Technical Consultants'
        ]
    },
    {
        id: 'Design',
        label: 'Design',
        matches: [
            'Head of Design',
            'Designers'
        ]
    },
    {
        id: 'Public Relations',
        label: 'Public Relations',
        matches: [
            'External Affairs Lead',
            'Head of Public Relations',
            'The Public Relations Team'
        ]
    }
];
function TeamPage() {
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All');
    const [activeCubeMember, setActiveCubeMember] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const { ref, isVisible } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useScrollReveal$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollReveal"])();
    const { navigate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$NavigationContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useNavigation"])();
    // Flat array of all members in the requested order (Faculty -> Chief Architect -> Executive -> following order)
    const allOrderedMembers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const list = [];
        ORDERED_DIVISIONS.forEach((divName)=>{
            const members = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SDC_TEAM"].filter((m)=>m.division === divName);
            list.push(...members);
        });
        return list;
    }, []);
    // Grouped sections for filtered division tabs
    const groupedSections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (selectedCategory === 'All') return [];
        const activeFilter = FILTER_CATEGORIES.find((c)=>c.id === selectedCategory);
        return ORDERED_DIVISIONS.map((divName)=>{
            if (activeFilter && activeFilter.matches && !activeFilter.matches.includes(divName)) {
                return null;
            }
            const members = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SDC_TEAM"].filter((m)=>m.division === divName);
            if (members.length === 0) return null;
            return {
                division: divName,
                members
            };
        }).filter(Boolean);
    }, [
        selectedCategory
    ]);
    const totalMembersShowing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (selectedCategory === 'All') return allOrderedMembers.length;
        return groupedSections.reduce((acc, s)=>acc + s.members.length, 0);
    }, [
        selectedCategory,
        allOrderedMembers,
        groupedSections
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-cream",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-sky border-b-2 border-ink px-6 py-10 md:px-10 md:py-14",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel text-[11px] text-ink md:text-xs",
                                    children: "SDC CIT / 2025–2026 TEAM DIRECTORY"
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl md:text-6xl",
                                    children: [
                                        "The",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, this),
                                        "Builders",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-pink",
                                            children: "."
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 96,
                                            columnNumber: 23
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 93,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-4 max-w-lg text-base leading-snug text-ink md:text-lg",
                                    children: "Meet the minds and hands behind the code, hackathons, design systems, and workshops at Student Developers Cell."
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 98,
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
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SDC_TEAM"].length,
                                                    " MEMBERS"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 103,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 102,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-hard",
                                            children: "Open Source & Innovation"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 105,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 101,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 89,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative hidden items-center justify-center lg:flex",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "blob-indigo-art relative h-52 w-full max-w-xs border-[3px] border-ink shadow-hard card-hover",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelHeart"], {
                                        cell: "10px",
                                        className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute right-5 top-5 h-8 w-8 rounded-full border-[3px] border-ink bg-pink animate-pulse-soft"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 117,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute bottom-5 left-5 h-7 w-7 rounded-full border-[3px] border-ink bg-cream animate-pulse-soft"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$PixelArt$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PixelSpark"], {
                                        cell: "4px",
                                        color: "#FFB5F8",
                                        className: "absolute right-8 bottom-8 animate-pulse-soft"
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute -left-5 -top-4 rotate-[-6deg] border-[3px] border-ink bg-lime px-3 py-1.5 shadow-hard",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "pixel text-[8px]",
                                            children: "PEOPLE OF SDC"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 121,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 120,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute -right-4 -bottom-4 rotate-[6deg] flex items-center gap-2 rounded-xl border-2 border-ink bg-white p-2 shadow-hard transition-transform duration-300 hover:rotate-0 hover:scale-105",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ink bg-creamDeep p-0.5",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: sdcLogo,
                                                    alt: "SDC",
                                                    className: "h-full w-full object-contain"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                                    lineNumber: 125,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 124,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "pixel text-[8px] font-bold text-ink",
                                                children: "CIT SDC"
                                            }, void 0, false, {
                                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                                lineNumber: 127,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 123,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 112,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/page-components/TeamPage.tsx",
                    lineNumber: 88,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/page-components/TeamPage.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "sticky top-[73px] z-20 border-b-2 border-ink bg-creamDeep/95 backdrop-blur px-6 py-3.5 md:px-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "pixel mr-2 text-[10px] text-inkSoft",
                                    children: "FILTER:"
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 138,
                                    columnNumber: 13
                                }, this),
                                FILTER_CATEGORIES.map((cat)=>{
                                    const active = selectedCategory === cat.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setSelectedCategory(cat.id),
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('rounded-full border-2 border-ink px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider transition-all', active ? 'bg-lime text-ink shadow-[2px_2px_0_#000] -translate-y-0.5' : 'bg-cream text-ink hover:bg-lime/30'),
                                        children: cat.label
                                    }, cat.id, false, {
                                        fileName: "[project]/src/page-components/TeamPage.tsx",
                                        lineNumber: 142,
                                        columnNumber: 17
                                    }, this);
                                })
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pixel text-[9px] text-peri font-bold",
                                children: [
                                    totalMembersShowing,
                                    " SHOWN • DRAG THE BADGE!"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/page-components/TeamPage.tsx",
                                lineNumber: 160,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/page-components/TeamPage.tsx",
                    lineNumber: 136,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/page-components/TeamPage.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "px-6 py-10 md:px-10 md:py-14",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: ref,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])('reveal', isVisible && 'visible'),
                        children: selectedCategory === 'All' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
                            children: allOrderedMembers.map((member)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberLanyardCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MemberLanyardCard"], {
                                    member: member,
                                    onClick: ()=>setActiveCubeMember(member)
                                }, member.id, false, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 174,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 172,
                            columnNumber: 13
                        }, this) : /* Filtered view: group by matching divisions */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: groupedSections.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-12 last:mb-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-2.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "font-display text-xl font-black uppercase tracking-tight text-ink md:text-2xl",
                                                            children: section.division
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                                            lineNumber: 188,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "pixel rounded-full border border-ink bg-lime px-2 py-0.5 text-[9px] font-bold text-ink",
                                                            children: [
                                                                section.members.length,
                                                                " ",
                                                                section.members.length === 1 ? 'member' : 'members'
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                                            lineNumber: 191,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                                    lineNumber: 187,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "pixel text-[8px] text-inkSoft hidden sm:inline",
                                                    children: "SDC CIT DIRECTORY"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                                    lineNumber: 195,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 186,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
                                            children: section.members.map((member)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberLanyardCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MemberLanyardCard"], {
                                                    member: member,
                                                    onClick: ()=>setActiveCubeMember(member)
                                                }, member.id, false, {
                                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                                    lineNumber: 202,
                                                    columnNumber: 23
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 200,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, section.division, true, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 185,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 183,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/page-components/TeamPage.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-14 overflow-hidden rounded-[28px] border-[3px] border-ink bg-lime p-6 md:p-10 shadow-hard",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-start justify-between gap-6 md:flex-row md:items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "pixel text-[9px] text-ink",
                                            children: "CALL FOR BUILDERS"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 219,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-1.5 font-display text-2xl font-black uppercase md:text-3xl text-ink",
                                            children: "Want to build with us?"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 220,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 max-w-xl text-sm font-medium text-ink md:text-base",
                                            children: "We recruit builders, designers, organizers, and curious makers every semester. Say hello or submit an enquiry!"
                                        }, void 0, false, {
                                            fileName: "[project]/src/page-components/TeamPage.tsx",
                                            lineNumber: 223,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 218,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "secondary",
                                    size: "md",
                                    onClick: ()=>navigate('contact'),
                                    children: "Get in Touch"
                                }, void 0, false, {
                                    fileName: "[project]/src/page-components/TeamPage.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/page-components/TeamPage.tsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/page-components/TeamPage.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/page-components/TeamPage.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$MemberCubeModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MemberCubeModal"], {
                member: activeCubeMember,
                onClose: ()=>setActiveCubeMember(null)
            }, void 0, false, {
                fileName: "[project]/src/page-components/TeamPage.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/page-components/TeamPage.tsx",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
}),
];})()

//# sourceMappingURL=src_1vytwb0u3lro0._.js.map