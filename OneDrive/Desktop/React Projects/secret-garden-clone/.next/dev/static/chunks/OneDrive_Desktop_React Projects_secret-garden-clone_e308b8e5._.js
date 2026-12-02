(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/cartStore.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
;
;
const useCartStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        cartItems: [],
        openCart: false,
        // openProductDrawer: false,
        addItem: (newItem)=>set((state)=>{
                const existingIndex = state.cartItems.find((item)=>item.id === newItem.id && item.size === newItem.size && item.colour === newItem.colour);
                if (existingIndex) {
                    const updated = [
                        ...state.cartItems
                    ];
                    updated[existingIndex] = {
                        ...updated[existingIndex],
                        qty: updated[existingIndex].qty + newItem.qty
                    };
                    return {
                        cartItems: updated
                    };
                }
                return {
                    cartItems: [
                        ...state.cartItems,
                        newItem
                    ]
                };
            }),
        removeItem: (id, size, colour)=>set((state)=>({
                    cartItems: state.cartItems.filter((item)=>!(item.id === id && item.size === size && item.colour === colour))
                })),
        updateItem: (id, size, colour, qty)=>set((state)=>({
                    cartItems: state.cartItems.map((item)=>item.id === id && item.size === size && item.colour === colour ? {
                            ...item,
                            qty
                        } : item)
                })),
        clearCart: ()=>set({
                cartItems: []
            }),
        toggleCart: ()=>set((state)=>({
                    openCart: !state.openCart
                })),
        // toggleProductDrawer: () =>
        //   set((state) => ({ openProductDrawer: !state.openProductDrawer })),
        getTotal: ()=>get().cartItems.reduce((total, item)=>total + item.price * item.qty, 0)
    }), {
    name: "cart-storage"
}));
const __TURBOPACK__default__export__ = useCartStore;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/gsap-animations/custom-gsap.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createCharFadeInScrollX",
    ()=>createCharFadeInScrollX,
    "createCharFadeInY",
    ()=>createCharFadeInY,
    "createFadeIn",
    ()=>createFadeIn,
    "createFadeInScroll",
    ()=>createFadeInScroll,
    "createSlideInX",
    ()=>createSlideInX,
    "createSlideInY",
    ()=>createSlideInY,
    "createWordFadeInX",
    ()=>createWordFadeInX,
    "createWordFadeInY",
    ()=>createWordFadeInY,
    "gsapHydrate",
    ()=>gsapHydrate
]);
/*
React Setup:

*** Install***
npm install gsap

*/ // Imports
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollSmoother$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/ScrollSmoother.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/SplitText.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$Flip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/Flip.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$MorphSVGPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/MorphSVGPlugin.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$DrawSVGPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/DrawSVGPlugin.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$Draggable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/Draggable.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$MotionPathPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/MotionPathPlugin.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$Observer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/Observer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$TextPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/TextPlugin.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$CustomEase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/CustomEase.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$EasePack$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/EasePack.js [app-client] (ecmascript)");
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
;
;
;
// Resgister Plugins
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollSmoother$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollSmoother"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SplitText"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$Flip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Flip"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$MorphSVGPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MorphSVGPlugin"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$DrawSVGPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawSVGPlugin"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$Draggable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Draggable"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$MotionPathPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MotionPathPlugin"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$Observer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Observer"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$TextPlugin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TextPlugin"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$CustomEase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CustomEase"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$EasePack$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EasePack"]);
function gsapHydrate(reactEffect, stateValue, stateBoolean) {
    reactEffect(()=>{
        stateValue(stateBoolean);
    }, []);
}
const createFadeIn = (options = {})=>({
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        ...options
    });
const createFadeInScroll = (trigger, options = {})=>({
        scrollTrigger: {
            trigger: trigger,
            toggleActions: "play none none reset",
            start: 'top 80%'
        },
        duration: 0.6,
        ease: 'power2.out',
        ...options
    });
const createSlideInX = (direction = 'left', options = {})=>({
        xPercent: direction === 'left' ? -100 : 100,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        ...options
    });
const createSlideInY = (direction = 'top', options = {})=>({
        yPercent: direction === 'top' ? -100 : 100,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        ...options
    });
const createCharFadeInScrollX = (trigger, options = {})=>({
        scrollTrigger: {
            trigger: trigger,
            toggleActions: "play pause resume reset"
        },
        opacity: 0,
        x: 20,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        ...options
    });
const createCharFadeInY = (trigger, options = {})=>({
        scrollTrigger: {
            trigger: trigger,
            toggleActions: "play none none reset"
        },
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        ...options
    });
const createWordFadeInX = (options = {})=>({
        x: 20,
        duration: 0.4,
        opacity: 0,
        ease: 'power2.in',
        stagger: 0.1,
        ...options
    });
const createWordFadeInY = (trigger, options = {})=>({
        scrollTrigger: {
            trigger: trigger,
            toggleActions: "play none none reset"
        },
        y: 20,
        duration: 0.4,
        opacity: 0,
        ease: 'power2.in',
        stagger: 0.1,
        ...options
    }); // RESETS
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HamburgerMenu",
    ()=>HamburgerMenu,
    "default",
    ()=>NavigationMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/navigation.js [app-client] (ecmascript)");
// Zustand
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/cartStore.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
// GSAP
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/gsap-animations/custom-gsap.js [app-client] (ecmascript)");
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
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]);
function HamburgerMenu(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "80e3f588a8d50130ebd64286458e040fa7a62d149a3565b13a3c2ddb47e8f62a") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "80e3f588a8d50130ebd64286458e040fa7a62d149a3565b13a3c2ddb47e8f62a";
    }
    const { onClick } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {}, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 31,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== onClick) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: onClick,
            className: "md:hidden",
            children: t1
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 38,
            columnNumber: 10
        }, this);
        $[2] = onClick;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c = HamburgerMenu;
function NavigationMenu(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(38);
    if ($[0] !== "80e3f588a8d50130ebd64286458e040fa7a62d149a3565b13a3c2ddb47e8f62a") {
        for(let $i = 0; $i < 38; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "80e3f588a8d50130ebd64286458e040fa7a62d149a3565b13a3c2ddb47e8f62a";
    }
    const { logo } = t0;
    const [isMenuOpen, setIsMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const toggleCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_NavigationMenuUseCartStore);
    const container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cartItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_NavigationMenuUseCartStore2);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [
            {
                id: 0,
                name: "Home",
                href: "/"
            },
            {
                id: 1,
                name: "Shop",
                href: "/shop"
            }
        ];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const menuItems = t1;
    let t2;
    if ($[2] !== pathname) {
        t2 = [
            pathname
        ];
        $[2] = pathname;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])(_NavigationMenuUseGSAP, t2);
    let t3;
    if ($[4] !== logo) {
        t3 = logo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: logo,
            width: 115,
            height: 47,
            sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
            priority: true,
            alt: "Secret Garden"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 89,
            columnNumber: 18
        }, this);
        $[4] = logo;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hover:scale-115 transition-all duration-500 ease-in-out",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                children: t3
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                lineNumber: 97,
                columnNumber: 83
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 97,
            columnNumber: 10
        }, this);
        $[6] = t3;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== pathname) {
        t5 = menuItems?.map({
            "NavigationMenu[(anonymous)()]": (item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: item.href,
                        className: `sg-font-medium ${"\n        relative px-3 py-2\n        after:content-['']\n        after:absolute after:left-0 after:-bottom-1\n        after:w-full after:h-0.5\n        after:bg-(--sg-green)\n        after:origin-center after:scale-x-0\n        after:transition-all after:duration-200 after:ease-out\n        hover:after:scale-x-90 cursor-pointer\n    "} ${pathname === item.href ? "bg-(--sg-green) rounded-xl text-white" : ""}`,
                        children: item.name
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                        lineNumber: 106,
                        columnNumber: 66
                    }, this)
                }, item.id, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                    lineNumber: 106,
                    columnNumber: 48
                }, this)
        }["NavigationMenu[(anonymous)()]"]);
        $[8] = pathname;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== cartItems.length) {
        t6 = cartItems.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "h-10 flex flex-row items-center justify-center",
            children: [
                "Cart",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "sg-badge-green",
                    children: cartItems.length
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                    lineNumber: 115,
                    columnNumber: 102
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 115,
            columnNumber: 33
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Cart"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 115,
            columnNumber: 170
        }, this);
        $[10] = cartItems.length;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t6 || $[13] !== toggleCart) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "sg-font-medium \n        relative px-3 py-2\n        after:content-['']\n        after:absolute after:left-0 after:-bottom-1\n        after:w-full after:h-0.5\n        after:bg-(--sg-green)\n        after:origin-center after:scale-x-0\n        after:transition-all after:duration-200 after:ease-out\n        hover:after:scale-x-90 cursor-pointer\n     p-0 h-10 flex justify-center items-center",
                onClick: toggleCart,
                children: t6
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                lineNumber: 123,
                columnNumber: 14
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 123,
            columnNumber: 10
        }, this);
        $[12] = t6;
        $[13] = toggleCart;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== t5 || $[16] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "hidden md:flex flex-row justify-end items-center gap-1 pt-10 md:pt-0 ",
                children: [
                    t5,
                    t7
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                lineNumber: 132,
                columnNumber: 15
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 132,
            columnNumber: 10
        }, this);
        $[15] = t5;
        $[16] = t7;
        $[17] = t8;
    } else {
        t8 = $[17];
    }
    let t9;
    if ($[18] !== isMenuOpen) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HamburgerMenu, {
            onClick: {
                "NavigationMenu[<HamburgerMenu>.onClick]": ()=>setIsMenuOpen(!isMenuOpen)
            }["NavigationMenu[<HamburgerMenu>.onClick]"]
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 141,
            columnNumber: 10
        }, this);
        $[18] = isMenuOpen;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    let t10;
    if ($[20] !== t4 || $[21] !== t8 || $[22] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-row justify-between items-center",
            children: [
                t4,
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 151,
            columnNumber: 11
        }, this);
        $[20] = t4;
        $[21] = t8;
        $[22] = t9;
        $[23] = t10;
    } else {
        t10 = $[23];
    }
    const t11 = `flex flex-col justify-center items-center gap-2 md:hidden transition-all duration-500 ease-in-out overflow-hidden ${isMenuOpen ? "opacity-100 max-h-300 translate-y-0 py-6" : "opacity-0 max-h-0 translate-y-0 pointer-events-none"}`;
    let t12;
    if ($[24] !== pathname) {
        t12 = menuItems?.map({
            "NavigationMenu[(anonymous)()]": (item_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: item_0.href,
                        className: `text-2xl ${"\n        relative px-3 py-2\n        after:content-['']\n        after:absolute after:left-0 after:-bottom-1\n        after:w-full after:h-0.5\n        after:bg-(--sg-green)\n        after:origin-center after:scale-x-0\n        after:transition-all after:duration-200 after:ease-out\n        hover:after:scale-x-90 cursor-pointer\n    "} ${pathname === item_0.href ? "bg-(--sg-green) rounded-xl text-white" : ""}`,
                        children: item_0.name
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                        lineNumber: 163,
                        columnNumber: 70
                    }, this)
                }, item_0.id, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                    lineNumber: 163,
                    columnNumber: 50
                }, this)
        }["NavigationMenu[(anonymous)()]"]);
        $[24] = pathname;
        $[25] = t12;
    } else {
        t12 = $[25];
    }
    let t13;
    if ($[26] !== cartItems.length) {
        t13 = cartItems.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex flex-row items-center",
            children: [
                "Cart",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "sg-font-small flex flex-row items-center bg-green-950 text-white px-2.5 py-0.5 ms-2 rounded-full",
                    children: cartItems.length
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                    lineNumber: 172,
                    columnNumber: 83
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 172,
            columnNumber: 34
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Cart"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 172,
            columnNumber: 233
        }, this);
        $[26] = cartItems.length;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== t13 || $[29] !== toggleCart) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "text-2xl",
                onClick: toggleCart,
                children: t13
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                lineNumber: 180,
                columnNumber: 15
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 180,
            columnNumber: 11
        }, this);
        $[28] = t13;
        $[29] = toggleCart;
        $[30] = t14;
    } else {
        t14 = $[30];
    }
    let t15;
    if ($[31] !== t11 || $[32] !== t12 || $[33] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: t11,
            children: [
                t12,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 189,
            columnNumber: 11
        }, this);
        $[31] = t11;
        $[32] = t12;
        $[33] = t14;
        $[34] = t15;
    } else {
        t15 = $[34];
    }
    let t16;
    if ($[35] !== t10 || $[36] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed right-0 left-0 z-50 backdrop-blur-3xl mask-[linear-gradient(to_bottom,black_80%,transparent)]",
            ref: container,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "gsap-nav relative m-4 p-4 rounded-3xl text-black bg-(--sg-lightgreen) overflow-hidden",
                children: [
                    t10,
                    t15
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
                lineNumber: 199,
                columnNumber: 144
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/client/navigation.jsx",
            lineNumber: 199,
            columnNumber: 11
        }, this);
        $[35] = t10;
        $[36] = t15;
        $[37] = t16;
    } else {
        t16 = $[37];
    }
    return t16;
}
_s(NavigationMenu, "svM/hvjZw5Ey7qD/oVGam3B8CjQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c1 = NavigationMenu;
function _NavigationMenuUseGSAP() {
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(".gsap-nav", (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSlideInY"])("top"));
}
function _NavigationMenuUseCartStore2(state_0) {
    return state_0.cartItems;
}
function _NavigationMenuUseCartStore(state) {
    return state.toggleCart;
}
var _c, _c1;
__turbopack_context__.k.register(_c, "HamburgerMenu");
__turbopack_context__.k.register(_c1, "NavigationMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Drawer",
    ()=>Drawer,
    "DrawerClose",
    ()=>DrawerClose,
    "DrawerContent",
    ()=>DrawerContent,
    "DrawerDescription",
    ()=>DrawerDescription,
    "DrawerFooter",
    ()=>DrawerFooter,
    "DrawerHeader",
    ()=>DrawerHeader,
    "DrawerOverlay",
    ()=>DrawerOverlay,
    "DrawerPortal",
    ()=>DrawerPortal,
    "DrawerTitle",
    ()=>DrawerTitle,
    "DrawerTrigger",
    ()=>DrawerTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/cn/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/vaul/dist/index.mjs [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function Drawer(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Root, {
            "data-slot": "drawer",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 27,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c = Drawer;
function DrawerTrigger(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Trigger, {
            "data-slot": "drawer-trigger",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 55,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c1 = DrawerTrigger;
function DrawerPortal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Portal, {
            "data-slot": "drawer-portal",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 83,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c2 = DrawerPortal;
function DrawerClose(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Close, {
            "data-slot": "drawer-close",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 111,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c3 = DrawerClose;
function DrawerOverlay(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Overlay, {
            "data-slot": "drawer-overlay",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 151,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c4 = DrawerOverlay;
function DrawerContent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(13);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 13; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let children;
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, children, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = className;
        $[4] = props;
    } else {
        children = $[2];
        className = $[3];
        props = $[4];
    }
    let t1;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DrawerOverlay, {}, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 188,
            columnNumber: 10
        }, this);
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== className) {
        t2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("group/drawer-content fixed z-50 flex h-auto flex-col bg-background", "data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b", "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t", "data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm", "data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm", className);
        $[6] = className;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    let t3;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full bg-muted group-data-[vaul-drawer-direction=bottom]/drawer-content:block"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 203,
            columnNumber: 10
        }, this);
        $[8] = t3;
    } else {
        t3 = $[8];
    }
    let t4;
    if ($[9] !== children || $[10] !== props || $[11] !== t2) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DrawerPortal, {
            "data-slot": "drawer-portal",
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Content, {
                    "data-slot": "drawer-content",
                    className: t2,
                    ...props,
                    children: [
                        t3,
                        children
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
                    lineNumber: 210,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 210,
            columnNumber: 10
        }, this);
        $[9] = children;
        $[10] = props;
        $[11] = t2;
        $[12] = t4;
    } else {
        t4 = $[12];
    }
    return t4;
}
_c5 = DrawerContent;
function DrawerHeader(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-slot": "drawer-header",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 252,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c6 = DrawerHeader;
function DrawerFooter(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("mt-auto flex flex-col gap-2 p-4", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-slot": "drawer-footer",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 293,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c7 = DrawerFooter;
function DrawerTitle(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("font-semibold text-foreground", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Title, {
            "data-slot": "drawer-title",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 334,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c8 = DrawerTitle;
function DrawerDescription(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8006c4c165dd081335518690f6e2d20b35f2ed19254520ac5ad30b91d195780a";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("text-sm text-muted-foreground", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$vaul$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"].Description, {
            "data-slot": "drawer-description",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx",
            lineNumber: 375,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c9 = DrawerDescription;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "Drawer");
__turbopack_context__.k.register(_c1, "DrawerTrigger");
__turbopack_context__.k.register(_c2, "DrawerPortal");
__turbopack_context__.k.register(_c3, "DrawerClose");
__turbopack_context__.k.register(_c4, "DrawerOverlay");
__turbopack_context__.k.register(_c5, "DrawerContent");
__turbopack_context__.k.register(_c6, "DrawerHeader");
__turbopack_context__.k.register(_c7, "DrawerFooter");
__turbopack_context__.k.register(_c8, "DrawerTitle");
__turbopack_context__.k.register(_c9, "DrawerDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/button.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Slot$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript) <export * as Slot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)");
;
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])(// "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
"flex items-center justify-center gap-2 border-2 h-12 pt-1 font-bold text-center transition-all cursor-pointer rounded-full", {
    variants: {
        variant: {
            sg_primary: "bg-(--sg-green) border-(--sg-green) text-white hover:bg-transparent hover:text-(--sg-green)",
            sg_secondary: "bg-transparent border-black text-(--sg-green) hover:bg-(--sg-green) hover:border-(--sg-green) hover:text-white",
            sg_drawer_close: "bg-transparent border-black text-(--sg-green) hover:bg-(--sg-green) hover:border-(--sg-green) hover:text-white text-sm rounded-full",
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
            outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "px-6",
            xs: "gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
            sm: "px-2.5 py-1",
            lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
            icon: "size-9",
            "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
            "icon-sm": "size-8",
            "icon-lg": "size-10"
        },
        font: {
            default: "text-md md:text-2xl",
            md: "text-md",
            sm: "text-sm",
            lg: "text-lg",
            xl: "text-xl"
        },
        width: {
            full: "block w-full",
            inline: "w-fit"
        },
        disabled: {
            true: "pointer-events-none opacity-50",
            false: ""
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default",
        font: "default",
        width: "full",
        disabled: "false"
    }
});
function Button(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(26);
    if ($[0] !== "81c127b7a37660ade6e3f9e34b7539606c24fd4ba323ef193f0418c742e1870b") {
        for(let $i = 0; $i < 26; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81c127b7a37660ade6e3f9e34b7539606c24fd4ba323ef193f0418c742e1870b";
    }
    let className;
    let props;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    if ($[1] !== t0) {
        ({ className, variant: t1, size: t2, font: t3, width: t4, disabled: t5, asChild: t6, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
        $[7] = t4;
        $[8] = t5;
        $[9] = t6;
    } else {
        className = $[2];
        props = $[3];
        t1 = $[4];
        t2 = $[5];
        t3 = $[6];
        t4 = $[7];
        t5 = $[8];
        t6 = $[9];
    }
    const variant = t1 === undefined ? "default" : t1;
    const size = t2 === undefined ? "default" : t2;
    const font = t3 === undefined ? "default" : t3;
    const width = t4 === undefined ? "default" : t4;
    const disabled = t5 === undefined ? "default" : t5;
    const asChild = t6 === undefined ? false : t6;
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Slot$3e$__["Slot"].Root : "button";
    let t7;
    if ($[10] !== className || $[11] !== disabled || $[12] !== font || $[13] !== size || $[14] !== variant || $[15] !== width) {
        t7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            font,
            width,
            disabled,
            className
        }));
        $[10] = className;
        $[11] = disabled;
        $[12] = font;
        $[13] = size;
        $[14] = variant;
        $[15] = width;
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    let t8;
    if ($[17] !== Comp || $[18] !== disabled || $[19] !== font || $[20] !== props || $[21] !== size || $[22] !== t7 || $[23] !== variant || $[24] !== width) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
            "data-slot": "button",
            "data-variant": variant,
            "data-size": size,
            "data-font": font,
            "data-width": width,
            "data-disabled": disabled,
            className: t7,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/button.jsx",
            lineNumber: 130,
            columnNumber: 10
        }, this);
        $[17] = Comp;
        $[18] = disabled;
        $[19] = font;
        $[20] = props;
        $[21] = size;
        $[22] = t7;
        $[23] = variant;
        $[24] = width;
        $[25] = t8;
    } else {
        t8 = $[25];
    }
    return t8;
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)");
;
;
;
;
function Input(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(11);
    if ($[0] !== "523afcb669be33a0d5a01ddbdbd71eeacf5a0128e129be2a37c64b1a21e7700b") {
        for(let $i = 0; $i < 11; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "523afcb669be33a0d5a01ddbdbd71eeacf5a0128e129be2a37c64b1a21e7700b";
    }
    let className;
    let props;
    let type;
    if ($[1] !== t0) {
        ({ className, type, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
        $[4] = type;
    } else {
        className = $[2];
        props = $[3];
        type = $[4];
    }
    let t1;
    if ($[5] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", className);
        $[5] = className;
        $[6] = t1;
    } else {
        t1 = $[6];
    }
    let t2;
    if ($[7] !== props || $[8] !== t1 || $[9] !== type) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: type,
            "data-slot": "input",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input.jsx",
            lineNumber: 40,
            columnNumber: 10
        }, this);
        $[7] = props;
        $[8] = t1;
        $[9] = type;
        $[10] = t2;
    } else {
        t2 = $[10];
    }
    return t2;
}
_c = Input;
;
var _c;
__turbopack_context__.k.register(_c, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dialog",
    ()=>Dialog,
    "DialogClose",
    ()=>DialogClose,
    "DialogContent",
    ()=>DialogContent,
    "DialogDescription",
    ()=>DialogDescription,
    "DialogFooter",
    ()=>DialogFooter,
    "DialogHeader",
    ()=>DialogHeader,
    "DialogOverlay",
    ()=>DialogOverlay,
    "DialogPortal",
    ()=>DialogPortal,
    "DialogTitle",
    ()=>DialogTitle,
    "DialogTrigger",
    ()=>DialogTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/button.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function Dialog(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Root, {
            "data-slot": "dialog",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 29,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c = Dialog;
function DialogTrigger(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Trigger, {
            "data-slot": "dialog-trigger",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c1 = DialogTrigger;
function DialogPortal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Portal, {
            "data-slot": "dialog-portal",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c2 = DialogPortal;
function DialogClose(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Close, {
            "data-slot": "dialog-close",
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 113,
            columnNumber: 10
        }, this);
        $[3] = props;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    return t1;
}
_c3 = DialogClose;
function DialogOverlay(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Overlay, {
            "data-slot": "dialog-overlay",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 153,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c4 = DialogOverlay;
function DialogContent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(16);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 16; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let children;
    let className;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ className, children, showCloseButton: t1, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = className;
        $[4] = props;
        $[5] = t1;
    } else {
        children = $[2];
        className = $[3];
        props = $[4];
        t1 = $[5];
    }
    const showCloseButton = t1 === undefined ? true : t1;
    let t2;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogOverlay, {}, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 195,
            columnNumber: 10
        }, this);
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[7] !== className) {
        t3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 outline-none sm:max-w-lg", className);
        $[7] = className;
        $[8] = t3;
    } else {
        t3 = $[8];
    }
    let t4;
    if ($[9] !== showCloseButton) {
        t4 = showCloseButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Close, {
            "data-slot": "dialog-close",
            className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "Close"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
                lineNumber: 210,
                columnNumber: 443
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 210,
            columnNumber: 29
        }, this);
        $[9] = showCloseButton;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    let t5;
    if ($[11] !== children || $[12] !== props || $[13] !== t3 || $[14] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogPortal, {
            "data-slot": "dialog-portal",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Content, {
                    "data-slot": "dialog-content",
                    className: t3,
                    ...props,
                    children: [
                        children,
                        t4
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
                    lineNumber: 218,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 218,
            columnNumber: 10
        }, this);
        $[11] = children;
        $[12] = props;
        $[13] = t3;
        $[14] = t4;
        $[15] = t5;
    } else {
        t5 = $[15];
    }
    return t5;
}
_c5 = DialogContent;
function DialogHeader(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col gap-2 text-center sm:text-left", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-slot": "dialog-header",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 261,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c6 = DialogHeader;
function DialogFooter(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let children;
    let className;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ className, showCloseButton: t1, children, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = className;
        $[4] = props;
        $[5] = t1;
    } else {
        children = $[2];
        className = $[3];
        props = $[4];
        t1 = $[5];
    }
    const showCloseButton = t1 === undefined ? false : t1;
    let t2;
    if ($[6] !== className) {
        t2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className);
        $[6] = className;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    let t3;
    if ($[8] !== showCloseButton) {
        t3 = showCloseButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Close, {
            asChild: true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                variant: "outline",
                children: "Close"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
                lineNumber: 311,
                columnNumber: 67
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 311,
            columnNumber: 29
        }, this);
        $[8] = showCloseButton;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    let t4;
    if ($[10] !== children || $[11] !== props || $[12] !== t2 || $[13] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-slot": "dialog-footer",
            className: t2,
            ...props,
            children: [
                children,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 319,
            columnNumber: 10
        }, this);
        $[10] = children;
        $[11] = props;
        $[12] = t2;
        $[13] = t3;
        $[14] = t4;
    } else {
        t4 = $[14];
    }
    return t4;
}
_c7 = DialogFooter;
function DialogTitle(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg leading-none font-semibold", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Title, {
            "data-slot": "dialog-title",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 362,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c8 = DialogTitle;
function DialogDescription(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "398ced7a6004b4e6fd5b7529ee95bcb9082969f6b31d19915b760734c3f60c7f";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-muted-foreground text-sm", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog$3e$__["Dialog"].Description, {
            "data-slot": "dialog-description",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx",
            lineNumber: 403,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c9 = DialogDescription;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "Dialog");
__turbopack_context__.k.register(_c1, "DialogTrigger");
__turbopack_context__.k.register(_c2, "DialogPortal");
__turbopack_context__.k.register(_c3, "DialogClose");
__turbopack_context__.k.register(_c4, "DialogOverlay");
__turbopack_context__.k.register(_c5, "DialogContent");
__turbopack_context__.k.register(_c6, "DialogHeader");
__turbopack_context__.k.register(_c7, "DialogFooter");
__turbopack_context__.k.register(_c8, "DialogTitle");
__turbopack_context__.k.register(_c9, "DialogDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Modal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/image.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/button.jsx [app-client] (ecmascript)");
// Lucide
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleX$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as CircleX>");
'use client';
;
;
;
;
;
;
;
function Modal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(22);
    if ($[0] !== "9fc667d3f7df964337a8f4f44e654ef843f0c68891dcbf7cf9854c89cfb80685") {
        for(let $i = 0; $i < 22; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9fc667d3f7df964337a8f4f44e654ef843f0c68891dcbf7cf9854c89cfb80685";
    }
    const { open, onOpenChange, trigger, modalTitle, modalText, children } = t0;
    let t1;
    if ($[1] !== trigger) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTrigger"], {
            asChild: true,
            children: trigger
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 31,
            columnNumber: 10
        }, this);
        $[1] = trigger;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: "https://eu-west-2.graphassets.com/cmk70usra0h7o07mj3leebcq2/cmmrrq955p3ts07l5wrjepoid",
            alt: "Secret Garden",
            fill: true,
            sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
            className: "object-fit rounded-md"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 39,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== modalTitle) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
            className: "sg-font-large",
            children: modalTitle
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 46,
            columnNumber: 10
        }, this);
        $[4] = modalTitle;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogClose"], {
            asChild: true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                variant: "sg_secondary",
                size: "sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleX$3e$__["CircleX"], {}, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
                    lineNumber: 54,
                    columnNumber: 79
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
                lineNumber: 54,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 54,
            columnNumber: 10
        }, this);
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== t3) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-row justify-between items-center",
                children: [
                    t3,
                    t4
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
                lineNumber: 61,
                columnNumber: 24
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[7] = t3;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] !== modalText) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogDescription"], {
            className: "sg-font-small text-black",
            children: modalText
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[9] = modalText;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== children) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogFooter"], {
            className: "flex flex-row justify-between",
            children: children
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 77,
            columnNumber: 10
        }, this);
        $[11] = children;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== t5 || $[14] !== t6 || $[15] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "sm:max-w-md bg-(--sg-olive) border-4 border-white",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white z-10 p-4 rounded-sm space-y-4 ",
                    children: [
                        t5,
                        t6,
                        t7
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
                    lineNumber: 85,
                    columnNumber: 91
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[13] = t5;
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== onOpenChange || $[18] !== open || $[19] !== t1 || $[20] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
            open: open,
            onOpenChange: onOpenChange,
            children: [
                t1,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx",
            lineNumber: 95,
            columnNumber: 10
        }, this);
        $[17] = onOpenChange;
        $[18] = open;
        $[19] = t1;
        $[20] = t8;
        $[21] = t9;
    } else {
        t9 = $[21];
    }
    return t9;
}
_c = Modal;
var _c;
__turbopack_context__.k.register(_c, "Modal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Cart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/image.js [app-client] (ecmascript)");
// Zustand
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/cartStore.js [app-client] (ecmascript)");
// GSAP
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/button.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$modal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-modal.jsx [app-client] (ecmascript)");
// Lucide
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleX$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as CircleX>");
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
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function Cart() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(83);
    if ($[0] !== "03f2a7329adbdfd13cd431635a69cd0c7e9cbefacf00822fdbbe5fc09650c6fa") {
        for(let $i = 0; $i < 83; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "03f2a7329adbdfd13cd431635a69cd0c7e9cbefacf00822fdbbe5fc09650c6fa";
    }
    const [openModal, setOpenModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [checkout, setCheckout] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])();
    const openCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_CartUseCartStore);
    const toggleCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_CartUseCartStore2);
    const cartItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_CartUseCartStore3);
    const removeItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_CartUseCartStore4);
    const updateItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_CartUseCartStore5);
    const clearCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_CartUseCartStore6);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(_CartUseCartStore7);
    let T0;
    let T1;
    let T2;
    let t0;
    let t1;
    let t10;
    let t11;
    let t12;
    let t13;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[1] !== cartItems || $[2] !== checkout || $[3] !== openCart || $[4] !== removeItem || $[5] !== toggleCart || $[6] !== updateItem) {
        const subtotal = cartItems.reduce(_CartCartItemsReduce, 0);
        T2 = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"];
        t11 = "right";
        t12 = openCart;
        t13 = toggleCart;
        T1 = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerContent"];
        t9 = "bg-gray-200";
        if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                src: "https://eu-west-2.graphassets.com/cmk70usra0h7o07mj3leebcq2/cmmru8sd7t41q07mlqiz36uu2",
                alt: "Secret Garden",
                fill: true,
                loading: "lazy",
                sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 100vw",
                className: "object-cover"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 69,
                columnNumber: 13
            }, this);
            $[24] = t10;
        } else {
            t10 = $[24];
        }
        t6 = "p-4 flex flex-col gap-4 justify-between h-screen z-10";
        let t14;
        if ($[25] !== cartItems.length) {
            t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerTitle"], {
                className: "text-4xl flex flex-row items-center justify-center",
                children: cartItems.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex flex-row items-center justify-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Cart"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                            lineNumber: 77,
                            columnNumber: 173
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "sg-font-small sg-badge-green ",
                            children: cartItems.length
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                            lineNumber: 77,
                            columnNumber: 190
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                    lineNumber: 77,
                    columnNumber: 113
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Cart"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                    lineNumber: 77,
                    columnNumber: 273
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 77,
                columnNumber: 13
            }, this);
            $[25] = cartItems.length;
            $[26] = t14;
        } else {
            t14 = $[26];
        }
        const t15 = !toggleCart;
        let t16;
        if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleX$3e$__["CircleX"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 86,
                columnNumber: 13
            }, this);
            $[27] = t16;
        } else {
            t16 = $[27];
        }
        let t17;
        if ($[28] !== t15) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerClose"], {
                asChild: true,
                className: "",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    className: " hover:bg-white hover:text-black",
                    variant: "sg_primary",
                    font: "sm",
                    size: "sm",
                    onClick: t15,
                    children: t16
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                    lineNumber: 93,
                    columnNumber: 54
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 93,
                columnNumber: 13
            }, this);
            $[28] = t15;
            $[29] = t17;
        } else {
            t17 = $[29];
        }
        if ($[30] !== t14 || $[31] !== t17) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerHeader"], {
                className: "flex flex-row justify-between items-center gap-2 pb-2 border-b border-black backdrop-blur-sm",
                children: [
                    t14,
                    t17
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 100,
                columnNumber: 12
            }, this);
            $[30] = t14;
            $[31] = t17;
            $[32] = t7;
        } else {
            t7 = $[32];
        }
        if ($[33] !== cartItems || $[34] !== removeItem || $[35] !== updateItem) {
            t8 = cartItems.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sg-font-xlarge flex flex-col justify-center items-center gap-4 py-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "No items found."
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                    lineNumber: 108,
                    columnNumber: 123
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 108,
                columnNumber: 37
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overflow-y-auto scroll-m-3.5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "space-y-4",
                    ref: container,
                    children: cartItems.map({
                        "Cart[cartItems.map()]": (items, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "grid grid-cols-4 gap-4 p-3 rounded-sm shadow-lg min-h-40 border-2 border-gray-300 backdrop-blur-md",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative rounded-sm overflow-hidden col-span-2 md:col-span-1",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: items.image,
                                            alt: items.title,
                                            fill: true,
                                            sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
                                            className: " object-cover absolute"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                            lineNumber: 109,
                                            columnNumber: 308
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                        lineNumber: 109,
                                        columnNumber: 230
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col justify-between gap-5 col-span-2 md:col-span-3 px-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col md:flex-row justify-between items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-md md:text-3xl font-bold",
                                                        children: items.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                        lineNumber: 109,
                                                        columnNumber: 632
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-md md:text-2xl",
                                                        children: [
                                                            "$",
                                                            (items.price * items.qty).toFixed(2)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                        lineNumber: 109,
                                                        columnNumber: 696
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                lineNumber: 109,
                                                columnNumber: 554
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm md:text-lg",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-row items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "sg-cart-details",
                                                                        children: "Qty:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                        lineNumber: 109,
                                                                        columnNumber: 1028
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                                        value: items.qty,
                                                                        type: "number",
                                                                        placeholder: "1",
                                                                        min: "1",
                                                                        max: "10",
                                                                        className: "rounded-4xl w-18 text-black border border-black font-bold",
                                                                        onChange: {
                                                                            "Cart[cartItems.map() > <Input>.onChange]": (e)=>updateItem(items.id, items.size, items.colour, Number(e.target.value))
                                                                        }["Cart[cartItems.map() > <Input>.onChange]"]
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                        lineNumber: 109,
                                                                        columnNumber: 1075
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                lineNumber: 109,
                                                                columnNumber: 978
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "sg-cart-details",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Size:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                        lineNumber: 111,
                                                                        columnNumber: 109
                                                                    }, this),
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                        children: items.size
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                        lineNumber: 111,
                                                                        columnNumber: 128
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                lineNumber: 111,
                                                                columnNumber: 78
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "sg-cart-details",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Colour:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                        lineNumber: 111,
                                                                        columnNumber: 182
                                                                    }, this),
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                        children: items.colour
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                        lineNumber: 111,
                                                                        columnNumber: 203
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                                lineNumber: 111,
                                                                columnNumber: 151
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                        lineNumber: 109,
                                                        columnNumber: 892
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        variant: "sg_primary",
                                                        width: "inline",
                                                        font: "md",
                                                        onClick: {
                                                            "Cart[cartItems.map() > <Button>.onClick]": ()=>removeItem(items.id, items.size, items.colour)
                                                        }["Cart[cartItems.map() > <Button>.onClick]"],
                                                        children: "Remove"
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                        lineNumber: 111,
                                                        columnNumber: 234
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                                lineNumber: 109,
                                                columnNumber: 780
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                        lineNumber: 109,
                                        columnNumber: 471
                                    }, this)
                                ]
                            }, `${items.id}-${items.size}-${items.colour}-${index}`, true, {
                                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                                lineNumber: 109,
                                columnNumber: 56
                            }, this)
                    }["Cart[cartItems.map()]"])
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                    lineNumber: 108,
                    columnNumber: 200
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 108,
                columnNumber: 154
            }, this);
            $[33] = cartItems;
            $[34] = removeItem;
            $[35] = updateItem;
            $[36] = t8;
        } else {
            t8 = $[36];
        }
        T0 = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerFooter"];
        t5 = "space-y-4 border-t border-black py-4";
        t3 = "flex flex-row justify-between items-center gap-4";
        const t18 = cartItems.length === 0;
        let t19;
        if ($[37] !== t18) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "sg_primary",
                    font: "xl",
                    width: "full",
                    disabled: t18,
                    children: "Checkout"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                    lineNumber: 128,
                    columnNumber: 18
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 128,
                columnNumber: 13
            }, this);
            $[37] = t18;
            $[38] = t19;
        } else {
            t19 = $[38];
        }
        const t20 = checkout && cartItems.length > 0;
        let t21;
        if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
            t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                variant: "sg_secondary",
                font: "lg",
                onClick: {
                    "Cart[<Button>.onClick]": ()=>setCheckout(false)
                }["Cart[<Button>.onClick]"],
                children: "Close"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 137,
                columnNumber: 13
            }, this);
            $[39] = t21;
        } else {
            t21 = $[39];
        }
        if ($[40] !== t19 || $[41] !== t20) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$modal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                trigger: t19,
                modalTitle: "Checkout unavailable",
                modalText: "Checkout not avaialble on demo.",
                open: t20,
                onOpenChange: setCheckout,
                className: "sg-font-large",
                children: t21
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 145,
                columnNumber: 12
            }, this);
            $[40] = t19;
            $[41] = t20;
            $[42] = t4;
        } else {
            t4 = $[42];
        }
        t0 = "font-bold text-xl md:text-2xl backdrop-blur-md rounded-2xl px-4 text-center leading-relaxed";
        t1 = "Subtotal: $";
        t2 = subtotal.toFixed(2);
        $[1] = cartItems;
        $[2] = checkout;
        $[3] = openCart;
        $[4] = removeItem;
        $[5] = toggleCart;
        $[6] = updateItem;
        $[7] = T0;
        $[8] = T1;
        $[9] = T2;
        $[10] = t0;
        $[11] = t1;
        $[12] = t10;
        $[13] = t11;
        $[14] = t12;
        $[15] = t13;
        $[16] = t2;
        $[17] = t3;
        $[18] = t4;
        $[19] = t5;
        $[20] = t6;
        $[21] = t7;
        $[22] = t8;
        $[23] = t9;
    } else {
        T0 = $[7];
        T1 = $[8];
        T2 = $[9];
        t0 = $[10];
        t1 = $[11];
        t10 = $[12];
        t11 = $[13];
        t12 = $[14];
        t13 = $[15];
        t2 = $[16];
        t3 = $[17];
        t4 = $[18];
        t5 = $[19];
        t6 = $[20];
        t7 = $[21];
        t8 = $[22];
        t9 = $[23];
    }
    let t14;
    if ($[43] !== t0 || $[44] !== t1 || $[45] !== t2) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: t0,
            children: [
                t1,
                t2
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 199,
            columnNumber: 11
        }, this);
        $[43] = t0;
        $[44] = t1;
        $[45] = t2;
        $[46] = t14;
    } else {
        t14 = $[46];
    }
    let t15;
    if ($[47] !== t14 || $[48] !== t3 || $[49] !== t4) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t4,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 209,
            columnNumber: 11
        }, this);
        $[47] = t14;
        $[48] = t3;
        $[49] = t4;
        $[50] = t15;
    } else {
        t15 = $[50];
    }
    const t16 = cartItems.length === 0;
    let t17;
    if ($[51] !== cartItems.length) {
        t17 = ({
            "Cart[<Button>.onClick]": ()=>setOpenModal(cartItems.length === 0 ? false : true)
        })["Cart[<Button>.onClick]"];
        $[51] = cartItems.length;
        $[52] = t17;
    } else {
        t17 = $[52];
    }
    let t18;
    if ($[53] !== t16 || $[54] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                variant: "sg_primary",
                font: "xl",
                disabled: t16,
                width: "full",
                onClick: t17,
                children: "Clear Cart"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
                lineNumber: 230,
                columnNumber: 16
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 230,
            columnNumber: 11
        }, this);
        $[53] = t16;
        $[54] = t17;
        $[55] = t18;
    } else {
        t18 = $[55];
    }
    const t19 = openModal && cartItems.length > 0;
    let t20;
    if ($[56] !== clearCart) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "sg_secondary",
            font: "lg",
            onClick: {
                "Cart[<Button>.onClick]": ()=>clearCart()
            }["Cart[<Button>.onClick]"],
            children: "Clear Cart Items"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 240,
            columnNumber: 11
        }, this);
        $[56] = clearCart;
        $[57] = t20;
    } else {
        t20 = $[57];
    }
    let t21;
    if ($[58] !== t18 || $[59] !== t19 || $[60] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$modal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            trigger: t18,
            modalTitle: "Are you sure?",
            modalText: "Clearing your cart will remove all items.",
            open: t19,
            onOpenChange: setOpenModal,
            className: "sg-font-large",
            children: t20
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 250,
            columnNumber: 11
        }, this);
        $[58] = t18;
        $[59] = t19;
        $[60] = t20;
        $[61] = t21;
    } else {
        t21 = $[61];
    }
    let t22;
    if ($[62] !== T0 || $[63] !== t15 || $[64] !== t21 || $[65] !== t5) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            className: t5,
            children: [
                t15,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 260,
            columnNumber: 11
        }, this);
        $[62] = T0;
        $[63] = t15;
        $[64] = t21;
        $[65] = t5;
        $[66] = t22;
    } else {
        t22 = $[66];
    }
    let t23;
    if ($[67] !== t22 || $[68] !== t6 || $[69] !== t7 || $[70] !== t8) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t6,
            children: [
                t7,
                t8,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 271,
            columnNumber: 11
        }, this);
        $[67] = t22;
        $[68] = t6;
        $[69] = t7;
        $[70] = t8;
        $[71] = t23;
    } else {
        t23 = $[71];
    }
    let t24;
    if ($[72] !== T1 || $[73] !== t10 || $[74] !== t23 || $[75] !== t9) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T1, {
            className: t9,
            children: [
                t10,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 282,
            columnNumber: 11
        }, this);
        $[72] = T1;
        $[73] = t10;
        $[74] = t23;
        $[75] = t9;
        $[76] = t24;
    } else {
        t24 = $[76];
    }
    let t25;
    if ($[77] !== T2 || $[78] !== t11 || $[79] !== t12 || $[80] !== t13 || $[81] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T2, {
            direction: t11,
            open: t12,
            onOpenChange: t13,
            children: t24
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx",
            lineNumber: 293,
            columnNumber: 11
        }, this);
        $[77] = T2;
        $[78] = t11;
        $[79] = t12;
        $[80] = t13;
        $[81] = t24;
        $[82] = t25;
    } else {
        t25 = $[82];
    }
    return t25;
}
_s(Cart, "fOP+5VR4UrkxzmnWCXqYWkfBOuI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$cartStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Cart;
function _CartCartItemsReduce(total, item) {
    return total + item.price * item.qty;
}
function _CartUseCartStore7(state_5) {
    return state_5.getTotal;
}
function _CartUseCartStore6(state_4) {
    return state_4.clearCart;
}
function _CartUseCartStore5(state_3) {
    return state_3.updateItem;
}
function _CartUseCartStore4(state_2) {
    return state_2.removeItem;
}
function _CartUseCartStore3(state_1) {
    return state_1.cartItems;
}
function _CartUseCartStore2(state_0) {
    return state_0.toggleCart;
}
function _CartUseCartStore(state) {
    return state.openCart;
}
var _c;
__turbopack_context__.k.register(_c, "Cart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/cart-provider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CartProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$products$2f$client$2f$product$2d$cart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/product-cart.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function CartProvider() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "62d09cb4caa2b17174a89d2f9bfdb0b1f5efab9ed32d25c61f0bf98de5682856") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "62d09cb4caa2b17174a89d2f9bfdb0b1f5efab9ed32d25c61f0bf98de5682856";
    }
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "CartProvider[useEffect()]": ()=>{
                setIsHydrated(true);
            }
        })["CartProvider[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    if ($[3] !== isHydrated) {
        t2 = isHydrated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$products$2f$client$2f$product$2d$cart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/products/client/cart-provider.jsx",
            lineNumber: 33,
            columnNumber: 23
        }, this) : null;
        $[3] = isHydrated;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    return t2;
}
_s(CartProvider, "I77IOq3pAPHaLortJPfCkmuM/a0=");
_c = CartProvider;
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/textarea.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Textarea",
    ()=>Textarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)");
;
;
;
;
function Textarea(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "f3b0f150720d8cc43373421f95a1fe80c72ad7287eaa0a28e55fe426d7a10f31") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f3b0f150720d8cc43373421f95a1fe80c72ad7287eaa0a28e55fe426d7a10f31";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
            "data-slot": "textarea",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/textarea.jsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c = Textarea;
;
var _c;
__turbopack_context__.k.register(_c, "Textarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InputGroup",
    ()=>InputGroup,
    "InputGroupAddon",
    ()=>InputGroupAddon,
    "InputGroupButton",
    ()=>InputGroupButton,
    "InputGroupInput",
    ()=>InputGroupInput,
    "InputGroupText",
    ()=>InputGroupText,
    "InputGroupTextarea",
    ()=>InputGroupTextarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/button.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$textarea$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/textarea.jsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
function InputGroup(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("group/input-group border-input dark:bg-input/30 relative flex w-full items-center rounded-md border shadow-xs transition-[color,box-shadow] outline-none", "h-9 min-w-0 has-[>textarea]:h-auto", "has-[>[data-align=inline-start]]:[&>input]:pl-2", "has-[>[data-align=inline-end]]:[&>input]:pr-2", "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3", "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3", "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot=input-group-control]:focus-visible]:ring-[3px]", "has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[[data-slot][aria-invalid=true]]:border-destructive dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-slot": "input-group",
            role: "group",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx",
            lineNumber: 42,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c = InputGroup;
const inputGroupAddonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("text-muted-foreground flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium select-none [&>svg:not([class*='size-'])]:size-4 [&>kbd]:rounded-[calc(var(--radius)-5px)] group-data-[disabled=true]/input-group:opacity-50", {
    variants: {
        align: {
            "inline-start": "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
            "inline-end": "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]",
            "block-start": "order-first w-full justify-start px-3 pt-3 [.border-b]:pb-3 group-has-[>input]/input-group:pt-2.5",
            "block-end": "order-last w-full justify-start px-3 pb-3 [.border-t]:pt-3 group-has-[>input]/input-group:pb-2.5"
        }
    },
    defaultVariants: {
        align: "inline-start"
    }
});
function InputGroupAddon(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf";
    }
    let className;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ className, align: t1, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
        $[4] = t1;
    } else {
        className = $[2];
        props = $[3];
        t1 = $[4];
    }
    const align = t1 === undefined ? "inline-start" : t1;
    let t2;
    if ($[5] !== align || $[6] !== className) {
        t2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(inputGroupAddonVariants({
            align
        }), className);
        $[5] = align;
        $[6] = className;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    let t3;
    if ($[8] !== align || $[9] !== props || $[10] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "group",
            "data-slot": "input-group-addon",
            "data-align": align,
            className: t2,
            onClick: _InputGroupAddonDivOnClick,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx",
            lineNumber: 104,
            columnNumber: 10
        }, this);
        $[8] = align;
        $[9] = props;
        $[10] = t2;
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    return t3;
}
_c1 = InputGroupAddon;
function _InputGroupAddonDivOnClick(e) {
    if (e.target.closest("button")) {
        return;
    }
    e.currentTarget.parentElement?.querySelector("input")?.focus();
}
const inputGroupButtonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("text-sm shadow-none flex gap-2 items-center", {
    variants: {
        size: {
            xs: "h-6 gap-1 px-2 rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-3.5 has-[>svg]:px-2",
            sm: "h-8 px-2.5 gap-1.5 rounded-md has-[>svg]:px-2.5",
            "icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
            "icon-sm": "size-8 p-0 has-[>svg]:p-0"
        }
    },
    defaultVariants: {
        size: "xs"
    }
});
function InputGroupButton(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(16);
    if ($[0] !== "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf") {
        for(let $i = 0; $i < 16; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf";
    }
    let className;
    let props;
    let t1;
    let t2;
    let t3;
    if ($[1] !== t0) {
        ({ className, type: t1, variant: t2, size: t3, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
    } else {
        className = $[2];
        props = $[3];
        t1 = $[4];
        t2 = $[5];
        t3 = $[6];
    }
    const type = t1 === undefined ? "button" : t1;
    const variant = t2 === undefined ? "ghost" : t2;
    const size = t3 === undefined ? "xs" : t3;
    let t4;
    if ($[7] !== className || $[8] !== size) {
        t4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(inputGroupButtonVariants({
            size
        }), className);
        $[7] = className;
        $[8] = size;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    let t5;
    if ($[10] !== props || $[11] !== size || $[12] !== t4 || $[13] !== type || $[14] !== variant) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            type: type,
            "data-size": size,
            variant: variant,
            className: t4,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx",
            lineNumber: 183,
            columnNumber: 10
        }, this);
        $[10] = props;
        $[11] = size;
        $[12] = t4;
        $[13] = type;
        $[14] = variant;
        $[15] = t5;
    } else {
        t5 = $[15];
    }
    return t5;
}
_c2 = InputGroupButton;
function InputGroupText(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-muted-foreground flex items-center gap-2 text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx",
            lineNumber: 227,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c3 = InputGroupText;
function InputGroupInput(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
            "data-slot": "input-group-control",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx",
            lineNumber: 268,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c4 = InputGroupInput;
function InputGroupTextarea(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "204b72bcd29a1b8eb75f393f6e7f8f956f84d6370d1d33a9ce5a210c3dccd6bf";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$textarea$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
            "data-slot": "input-group-control",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx",
            lineNumber: 309,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c5 = InputGroupTextarea;
;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "InputGroup");
__turbopack_context__.k.register(_c1, "InputGroupAddon");
__turbopack_context__.k.register(_c2, "InputGroupButton");
__turbopack_context__.k.register(_c3, "InputGroupText");
__turbopack_context__.k.register(_c4, "InputGroupInput");
__turbopack_context__.k.register(_c5, "InputGroupTextarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/spinner.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Spinner",
    ()=>Spinner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2Icon$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2Icon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)");
;
;
;
;
function Spinner(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "1a2ed256241ba707a076fc19ff5e7b680fb40dc23f0f93b89ea432b81c8baa55") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1a2ed256241ba707a076fc19ff5e7b680fb40dc23f0f93b89ea432b81c8baa55";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("size-4 animate-spin", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2Icon$3e$__["Loader2Icon"], {
            role: "status",
            "aria-label": "Loading",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/spinner.jsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c = Spinner;
;
var _c;
__turbopack_context__.k.register(_c, "Spinner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NewsletterForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// Formspree
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$formspree$2f$react$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@formspree/react/dist/index.mjs [app-client] (ecmascript) <locals>");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/input-group.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/button.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/dialog.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$spinner$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/spinner.jsx [app-client] (ecmascript)");
// Lucide
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$move$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoveRight$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/move-right.js [app-client] (ecmascript) <export default as MoveRight>");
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
const inputField = 'w-full py-6 px-2 border-black border-2 rounded-xl bg-transparent';
const submitIcon = 'size-8 text-black cursor-pointer';
function NewsletterForm() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(36);
    if ($[0] !== "d5e9890ef89b61e6303c8d3d95b5a33ef984be9920aef2c1e01cbbf286c948d2") {
        for(let $i = 0; $i < 36; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d5e9890ef89b61e6303c8d3d95b5a33ef984be9920aef2c1e01cbbf286c948d2";
    }
    const [state, handleSubmit, reset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$formspree$2f$react$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useForm"])("mojnjkko");
    const [openModal, setOpenModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [firstName, setFirstName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [lastName, setLastName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t0;
    let t1;
    if ($[1] !== state.succeeded) {
        t0 = ({
            "NewsletterForm[useEffect()]": ()=>{
                if (state.succeeded) {
                    setOpenModal(true);
                }
            }
        })["NewsletterForm[useEffect()]"];
        t1 = [
            state.succeeded
        ];
        $[1] = state.succeeded;
        $[2] = t0;
        $[3] = t1;
    } else {
        t0 = $[2];
        t1 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    if ($[4] !== reset) {
        t2 = ({
            "NewsletterForm[handleCloseModal]": ()=>{
                reset();
                setFirstName("");
                setLastName("");
                setEmail("");
                setOpenModal(false);
            }
        })["NewsletterForm[handleCloseModal]"];
        $[4] = reset;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    const handleCloseModal = t2;
    let t3;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "NewsletterForm[<InputGroupInput>.onChange]": (e)=>setFirstName(e.target.value)
        })["NewsletterForm[<InputGroupInput>.onChange]"];
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] !== firstName) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputGroup"], {
            className: `${inputField}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputGroupInput"], {
                placeholder: "FIRST NAME",
                type: "text",
                name: "First Name",
                autoComplete: "true",
                required: true,
                value: firstName,
                onChange: t3
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                lineNumber: 77,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 77,
            columnNumber: 10
        }, this);
        $[7] = firstName;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = ({
            "NewsletterForm[<InputGroupInput>.onChange]": (e_0)=>setLastName(e_0.target.value)
        })["NewsletterForm[<InputGroupInput>.onChange]"];
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== lastName) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputGroup"], {
            className: `${inputField}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputGroupInput"], {
                placeholder: "LAST NAME",
                type: "text",
                name: "Last Name",
                autoComplete: "true",
                required: true,
                value: lastName,
                onChange: t5
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                lineNumber: 94,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 94,
            columnNumber: 10
        }, this);
        $[10] = lastName;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t4 || $[13] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
            children: [
                t4,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 102,
            columnNumber: 10
        }, this);
        $[12] = t4;
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "NewsletterForm[<InputGroupInput>.onChange]": (e_1)=>setEmail(e_1.target.value)
        })["NewsletterForm[<InputGroupInput>.onChange]"];
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    let t9;
    if ($[16] !== email) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputGroupInput"], {
            placeholder: "YOUR EMAIL",
            type: "email",
            name: "email",
            autoComplete: "true",
            required: true,
            value: email,
            onChange: t8
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 120,
            columnNumber: 10
        }, this);
        $[16] = email;
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] !== state.submitting) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputGroupAddon"], {
            align: "inline-end",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                children: state.submitting ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$spinner$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Spinner"], {
                    className: `${submitIcon}`
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                    lineNumber: 128,
                    columnNumber: 89
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$move$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoveRight$3e$__["MoveRight"], {
                    className: `${submitIcon}`
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                    lineNumber: 128,
                    columnNumber: 131
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                lineNumber: 128,
                columnNumber: 47
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 128,
            columnNumber: 11
        }, this);
        $[18] = state.submitting;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== t10 || $[21] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$input$2d$group$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InputGroup"], {
            className: `${inputField}`,
            children: [
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 136,
            columnNumber: 11
        }, this);
        $[20] = t10;
        $[21] = t9;
        $[22] = t11;
    } else {
        t11 = $[22];
    }
    let t12;
    if ($[23] !== handleSubmit || $[24] !== t11 || $[25] !== t7) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            className: "min-w-75 flex flex-col gap-4",
            children: [
                t7,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 145,
            columnNumber: 11
        }, this);
        $[23] = handleSubmit;
        $[24] = t11;
        $[25] = t7;
        $[26] = t12;
    } else {
        t12 = $[26];
    }
    let t13;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                    className: "text-4xl",
                    children: "Thank You!"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                    lineNumber: 155,
                    columnNumber: 25
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogDescription"], {
                    className: "text-md text-black",
                    children: "You are now subscribed to our newsletter!"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                    lineNumber: 155,
                    columnNumber: 83
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 155,
            columnNumber: 11
        }, this);
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== handleCloseModal) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "sm:max-w-md bg-(--sg-olive) border-4 border-(--sg-green)",
            children: [
                t13,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogFooter"], {
                    className: "sm:justify-start",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogClose"], {
                        asChild: true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "sg_primary",
                            font: "sm",
                            onClick: handleCloseModal,
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                            lineNumber: 162,
                            columnNumber: 171
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                        lineNumber: 162,
                        columnNumber: 143
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
                    lineNumber: 162,
                    columnNumber: 100
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 162,
            columnNumber: 11
        }, this);
        $[28] = handleCloseModal;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== openModal || $[31] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$dialog$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
            open: openModal,
            onOpenChange: setOpenModal,
            className: "",
            children: t14
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        $[30] = openModal;
        $[31] = t14;
        $[32] = t15;
    } else {
        t15 = $[32];
    }
    let t16;
    if ($[33] !== t12 || $[34] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t12,
                t15
            ]
        }, void 0, true);
        $[33] = t12;
        $[34] = t15;
        $[35] = t16;
    } else {
        t16 = $[35];
    }
    return t16;
}
_s(NewsletterForm, "ODuCVe8f/slwtuEFDQ2751JTbSk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$formspree$2f$react$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useForm"]
    ];
});
_c = NewsletterForm;
var _c;
__turbopack_context__.k.register(_c, "NewsletterForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/separator.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Separator",
    ()=>Separator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$separator$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Separator$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@radix-ui/react-separator/dist/index.mjs [app-client] (ecmascript) <export * as Separator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/utils.js [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
const styleVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px border-t-3 bg-transparent", {
    variants: {
        size: {
            xl: 'py-7',
            lg: 'py-5',
            md: 'py-3',
            sm: 'py-1'
        },
        bg: {
            transparent: 'border-0',
            black: 'border-black ',
            green: 'border-(--sg-green)',
            olive: 'border-(--sg-olive)'
        }
    },
    defaultVariants: {
        size: "sm",
        bg: "transparent"
    }
});
function Separator(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "7d1ba24fb1c0ea060667dd16f54a4f82abf02014c437329caddb5c46e1729e7f") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7d1ba24fb1c0ea060667dd16f54a4f82abf02014c437329caddb5c46e1729e7f";
    }
    let className;
    let props;
    let t1;
    let t2;
    let t3;
    let t4;
    if ($[1] !== t0) {
        ({ className, orientation: t1, decorative: t2, size: t3, bg: t4, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
        $[7] = t4;
    } else {
        className = $[2];
        props = $[3];
        t1 = $[4];
        t2 = $[5];
        t3 = $[6];
        t4 = $[7];
    }
    const orientation = t1 === undefined ? "horizontal" : t1;
    const decorative = t2 === undefined ? true : t2;
    const size = t3 === undefined ? "sm" : t3;
    const bg = t4 === undefined ? "transparent" : t4;
    let t5;
    if ($[8] !== bg || $[9] !== className || $[10] !== size) {
        t5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(styleVariants({
            size,
            bg
        }), className);
        $[8] = bg;
        $[9] = className;
        $[10] = size;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[12] !== bg || $[13] !== decorative || $[14] !== orientation || $[15] !== props || $[16] !== size || $[17] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$separator$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Separator$3e$__["Separator"].Root, {
            "data-slot": "separator",
            decorative: decorative,
            orientation: orientation,
            size: size,
            bg: bg,
            className: t5,
            ...props
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/separator.jsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[12] = bg;
        $[13] = decorative;
        $[14] = orientation;
        $[15] = props;
        $[16] = size;
        $[17] = t5;
        $[18] = t6;
    } else {
        t6 = $[18];
    }
    return t6;
}
_c = Separator;
;
var _c;
__turbopack_context__.k.register(_c, "Separator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/layout/heading.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Heading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/navigation.js [app-client] (ecmascript)");
// GSAP
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/SplitText.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/gsap-animations/custom-gsap.js [app-client] (ecmascript)");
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
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SplitText"]);
function Heading({ title }) {
    _s();
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gsapHydrate"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"], setIsHydrated, true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])({
        "Heading.useGSAP": ()=>{
            if (!isHydrated) return;
            // ScrollTrigger.getAll().forEach(trigger => trigger.kill());
            __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
            let splitText = new __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SplitText"](container.current, {
                type: "chars, words"
            });
            setTimeout({
                "Heading.useGSAP": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(splitText.words, (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createWordFadeInY"])(container.current, {
                        stagger: 0.1
                    }));
                }
            }["Heading.useGSAP"], 100);
        // return () => {
        //     ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        // };
        }
    }["Heading.useGSAP"], {
        scope: container,
        dependencies: [
            isHydrated,
            pathname
        ]
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-b-4 border-(--sg-olive) mb-4",
        ref: container,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "py-2",
            children: title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: title
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/layout/heading.jsx",
                lineNumber: 44,
                columnNumber: 27
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/layout/heading.jsx",
            lineNumber: 43,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/layout/heading.jsx",
        lineNumber: 42,
        columnNumber: 10
    }, this);
}
_s(Heading, "yogm/JXC2iJdkIzjst/TL7lTyZY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = Heading;
var _c;
__turbopack_context__.k.register(_c, "Heading");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterNewsletter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/navigation.js [app-client] (ecmascript)");
// GSAP
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/gsap-animations/custom-gsap.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$form$2f$newsletter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/form/newsletter.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$separator$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/separator.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$layout$2f$heading$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/layout/heading.jsx [app-client] (ecmascript)");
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
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"], __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function FooterNewsletter() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "62c17f3ff42973dba7d38167b10813ba110864fe520968e1f989d01c8f7c7eb1") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "62c17f3ff42973dba7d38167b10813ba110864fe520968e1f989d01c8f7c7eb1";
    }
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "FooterNewsletter[useEffect()]": ()=>{
                setIsHydrated(true);
            }
        })["FooterNewsletter[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    if ($[3] !== isHydrated) {
        t2 = ({
            "FooterNewsletter[useGSAP()]": ()=>{
                if (!container.current) {
                    return;
                }
                console.log("Hydration: ", isHydrated);
                setTimeout(_FooterNewsletterUseGSAPSetTimeout, 100);
            }
        })["FooterNewsletter[useGSAP()]"];
        $[3] = isHydrated;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== isHydrated || $[6] !== pathname) {
        t3 = {
            dependencies: [
                pathname,
                isHydrated
            ]
        };
        $[5] = isHydrated;
        $[6] = pathname;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])(t2, t3);
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$layout$2f$heading$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            title: "Join our Newsletter"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
            lineNumber: 75,
            columnNumber: 10
        }, this);
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "",
            children: "Subcribe now to recieve our monthly newsletter! Awesome features include:"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
            lineNumber: 82,
            columnNumber: 10
        }, this);
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gsap-info",
            children: [
                t5,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: " sg-list p-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Newsletter only disocunts."
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                            lineNumber: 89,
                            columnNumber: 70
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "New plant promos & reveals."
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                            lineNumber: 89,
                            columnNumber: 105
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Tales of our amazing plants."
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                            lineNumber: 89,
                            columnNumber: 145
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Compeition winner lists and articles."
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                            lineNumber: 89,
                            columnNumber: 182
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                    lineNumber: 89,
                    columnNumber: 41
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "",
                    children: "And much more...!"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                    lineNumber: 89,
                    columnNumber: 233
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "bg-white pb-6 px-10 lg:px-30 w-full overflow-hidden",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-8 items-center",
                    ref: container,
                    children: [
                        t6,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "gsap-form",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$form$2f$newsletter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                                lineNumber: 96,
                                columnNumber: 202
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                            lineNumber: 96,
                            columnNumber: 175
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                    lineNumber: 96,
                    columnNumber: 87
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$separator$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {
                    size: "md"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
                    lineNumber: 96,
                    columnNumber: 222
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx",
            lineNumber: 96,
            columnNumber: 10
        }, this);
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    return t7;
}
_s(FooterNewsletter, "diVPizCuyJD+Odla00fY5PbpFWw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = FooterNewsletter;
function _FooterNewsletterUseGSAPSetTimeout() {
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".gsap-info", (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFadeInScroll"])(".gsap-info", {
        xPercent: -100,
        opacity: 0
    }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFadeInScroll"])(".gsap-info", {
        xPercent: 0,
        opacity: 1
    }));
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".gsap-form", (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFadeInScroll"])(".gsap-form", {
        xPercent: 100,
        opacity: 0
    }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$gsap$2d$animations$2f$custom$2d$gsap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createFadeInScroll"])(".gsap-form", {
        xPercent: 0,
        opacity: 1
    }));
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
}
var _c;
__turbopack_context__.k.register(_c, "FooterNewsletter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-gallery.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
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
__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function FooterGallery(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(8);
    if ($[0] !== "6587b24fd88cf7d4fe1c447552a5167669ba0cb0a86aa6f756954840cdc18f94") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6587b24fd88cf7d4fe1c447552a5167669ba0cb0a86aa6f756954840cdc18f94";
    }
    const { gallery } = t0;
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const containerGallery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])();
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "FooterGallery[useGSAP()]": ()=>{
                __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].getAll().forEach(_FooterGalleryUseGSAPAnonymous);
                setTimeout({
                    "FooterGallery[useGSAP() > setTimeout()]": ()=>{
                        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".gsap-footer-gallery", {
                            scrollTrigger: {
                                trigger: containerGallery.current,
                                scrub: true
                            },
                            scale: 1.5,
                            duration: 0.6,
                            ease: "power2.out"
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
                    }
                }["FooterGallery[useGSAP() > setTimeout()]"], 50);
                return _temp;
            }
        })["FooterGallery[useGSAP()]"];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== pathname) {
        t2 = [
            pathname
        ];
        $[2] = pathname;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])(t1, t2);
    let t3;
    if ($[4] !== gallery) {
        t3 = gallery?.map(_FooterGalleryAnonymous);
        $[4] = gallery;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            ref: containerGallery,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "grid grid-cols-2 md:grid-cols-4 gap-6 justify-center h-100 md:h-50 lg:h-65 xl:h-70 xxl:h-80",
                children: t3
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-gallery.jsx",
                lineNumber: 69,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-gallery.jsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[6] = t3;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    return t4;
}
_s(FooterGallery, "IN9MdkGJABSUiTNo7ES5KbesgPU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = FooterGallery;
function _FooterGalleryAnonymous(img) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "relative flex justify-center h-full w-full rounded-xl overflow-hidden",
        children: img && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: img.url,
            loading: "eager",
            fill: true,
            sizes: "(min-width: 768px) 100vw, 33vw",
            className: "gsap-footer-gallery object-cover",
            alt: "Gallery"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-gallery.jsx",
            lineNumber: 78,
            columnNumber: 117
        }, this)
    }, img.id, false, {
        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-gallery.jsx",
        lineNumber: 78,
        columnNumber: 10
    }, this);
}
function _temp() {
    __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].getAll().forEach(_FooterGalleryUseGSAPAnonymousAnonymous);
}
function _FooterGalleryUseGSAPAnonymousAnonymous(trigger_0) {
    return trigger_0.kill();
}
function _FooterGalleryUseGSAPAnonymous(trigger) {
    trigger.kill();
}
var _c;
__turbopack_context__.k.register(_c, "FooterGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-services.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterServices
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/image.js [app-client] (ecmascript)");
;
;
;
;
function FooterServices(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "c1da6a6c40541cdf3ccc79e3dba3490dccae65980a6022230871bdcbba876464") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c1da6a6c40541cdf3ccc79e3dba3490dccae65980a6022230871bdcbba876464";
    }
    const { services } = t0;
    let t1;
    if ($[1] !== services) {
        t1 = services?.map(_FooterServicesAnonymous);
        $[1] = services;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "border-b border-b-gray-400",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "flex flex-col md:flex-row justify-between gap-6 pb-4 ",
                    children: t1
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-services.jsx",
                    lineNumber: 27,
                    columnNumber: 63
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-services.jsx",
                lineNumber: 27,
                columnNumber: 54
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-services.jsx",
            lineNumber: 27,
            columnNumber: 10
        }, this);
        $[3] = t1;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    return t2;
}
_c = FooterServices;
function _FooterServicesAnonymous(service) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "relative flex flex-row flex-wrap items-center gap-4 text-xl lg:text-2xl",
        children: [
            service.beforeImage?.url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                src: service.beforeImage.url,
                width: 36,
                height: 36,
                sizes: "(max-width: 768px) 100vw, 33vw",
                className: "object-cover",
                alt: service.title
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-services.jsx",
                lineNumber: 36,
                columnNumber: 144
            }, this),
            service.title
        ]
    }, service.id, true, {
        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-services.jsx",
        lineNumber: 36,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "FooterServices");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-about.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterAbout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
;
function FooterAbout(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(8);
    if ($[0] !== "7cc6c67cc11a14227eb2496f673c004e3391b4d1e1e0a07f8cd2e49beac47d9c") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7cc6c67cc11a14227eb2496f673c004e3391b4d1e1e0a07f8cd2e49beac47d9c";
    }
    const { footer } = t0;
    let t1;
    if ($[1] !== footer.aboutUs) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            children: footer.aboutUs
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-about.jsx",
            lineNumber: 16,
            columnNumber: 10
        }, this);
        $[1] = footer.aboutUs;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== footer.aboutUsDesc) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: footer.aboutUsDesc
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-about.jsx",
            lineNumber: 24,
            columnNumber: 10
        }, this);
        $[3] = footer.aboutUsDesc;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== t1 || $[6] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "md:col-span-2",
            children: [
                t1,
                t2
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-about.jsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    return t3;
}
_c = FooterAbout;
var _c;
__turbopack_context__.k.register(_c, "FooterAbout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-link.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HoverLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
;
;
;
;
const hoverStyle = 'inline px-3 py-1.5 rounded-[50px] active:opacity-50 transition-all duration-300 ease-in-out cursor-pointer';
const hoverColours = {
    black: 'hover:bg-black hover:text-white',
    white: 'hover:bg-white hover:text-black'
};
const textAlign = {
    left: 'text-start',
    center: 'text-center',
    right: 'text-end'
};
function HoverLink(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "0cce2f7bb4a8a9cf6dd13f42d0619b05206df39a0af783bfcf4292bf8cb19dbf") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "0cce2f7bb4a8a9cf6dd13f42d0619b05206df39a0af783bfcf4292bf8cb19dbf";
    }
    const { variant: t1, text: t2, children } = t0;
    const variant = t1 === undefined ? "primary" : t1;
    const text = t2 === undefined ? "left" : t2;
    const appliedHover = hoverColours[variant] ?? hoverColours.black;
    const appliedText = textAlign[text] ?? textAlign.left;
    const t3 = `${hoverStyle} ${appliedHover} ${appliedText}`;
    let t4;
    if ($[1] !== children || $[2] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t3,
            children: children
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-link.jsx",
            lineNumber: 37,
            columnNumber: 10
        }, this);
        $[1] = children;
        $[2] = t3;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    return t4;
}
_c = HoverLink;
var _c;
__turbopack_context__.k.register(_c, "HoverLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterContact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$link$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-link.jsx [app-client] (ecmascript)");
// Lucide
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/mail.js [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/phone.js [app-client] (ecmascript) <export default as Phone>");
;
;
;
;
;
;
function FooterContact(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(17);
    if ($[0] !== "011e37ecc8087eb506dbe79277d030a478996df4d209b78812ffcf54cdf11b9d") {
        for(let $i = 0; $i < 17; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "011e37ecc8087eb506dbe79277d030a478996df4d209b78812ffcf54cdf11b9d";
    }
    const { footer } = t0;
    let t1;
    if ($[1] !== footer.contactUs) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            children: footer.contactUs
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
            lineNumber: 21,
            columnNumber: 10
        }, this);
        $[1] = footer.contactUs;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
            size: "16"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
            lineNumber: 29,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const t3 = `mailto:${footer.email}`;
    let t4;
    if ($[4] !== footer.email || $[5] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            className: "flex flex-row items-center gap-2",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$link$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: t3,
                        title: footer.email,
                        children: footer.email
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
                        lineNumber: 37,
                        columnNumber: 74
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
                    lineNumber: 37,
                    columnNumber: 63
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
            lineNumber: 37,
            columnNumber: 10
        }, this);
        $[4] = footer.email;
        $[5] = t3;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
            size: "16"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
            lineNumber: 46,
            columnNumber: 10
        }, this);
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    const t6 = `tel:${footer.phoneNumber}`;
    let t7;
    if ($[8] !== footer.phoneNumber || $[9] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            className: "flex flex-row items-center gap-2",
            children: [
                t5,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$link$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: t6,
                        title: footer.phoneNumber,
                        children: footer.phoneNumber
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
                        lineNumber: 54,
                        columnNumber: 74
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
                    lineNumber: 54,
                    columnNumber: 63
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
            lineNumber: 54,
            columnNumber: 10
        }, this);
        $[8] = footer.phoneNumber;
        $[9] = t6;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== t4 || $[12] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "flex flex-col gap-1.5 break-all",
            children: [
                t4,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
            lineNumber: 63,
            columnNumber: 10
        }, this);
        $[11] = t4;
        $[12] = t7;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== t1 || $[15] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t1,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx",
            lineNumber: 72,
            columnNumber: 10
        }, this);
        $[14] = t1;
        $[15] = t8;
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    return t9;
}
_c = FooterContact;
var _c;
__turbopack_context__.k.register(_c, "FooterContact");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterSocials
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$link$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-link.jsx [app-client] (ecmascript)");
;
;
;
;
function FooterSocials(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "13c4baa3ece6df37be8fef3e7b4c05fc83c4e18da6d9faf25a9c7e11a1bbe70b") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "13c4baa3ece6df37be8fef3e7b4c05fc83c4e18da6d9faf25a9c7e11a1bbe70b";
    }
    const { footer, socials } = t0;
    let t1;
    if ($[1] !== footer.followUs) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            children: footer.followUs
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx",
            lineNumber: 19,
            columnNumber: 10
        }, this);
        $[1] = footer.followUs;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== socials) {
        t2 = socials?.map(_FooterSocialsAnonymous);
        $[3] = socials;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "flex flex-col",
            children: t2
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx",
            lineNumber: 35,
            columnNumber: 10
        }, this);
        $[5] = t2;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] !== t1 || $[8] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t1,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        $[7] = t1;
        $[8] = t3;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    return t4;
}
_c = FooterSocials;
function _FooterSocialsAnonymous(social) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "max-w-6 ",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: social.link,
            target: "_blank",
            title: social.title,
            className: "flex flex-row justify-start items-center gap-4",
            children: [
                social.beforeImage?.url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: social.beforeImage.url,
                    alt: social.title
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx",
                    lineNumber: 53,
                    columnNumber: 197
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$link$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    variant: "black",
                    children: social.title
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx",
                    lineNumber: 53,
                    columnNumber: 253
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx",
            lineNumber: 53,
            columnNumber: 51
        }, this)
    }, social.id, false, {
        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx",
        lineNumber: 53,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "FooterSocials");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-year.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterYear
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
;
function FooterYear(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "5ce82f82dd876a6ecd42370358243975d831c256832ee9ad1c3f6b17ed252e73") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "5ce82f82dd876a6ecd42370358243975d831c256832ee9ad1c3f6b17ed252e73";
    }
    let year;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        year = new Date();
        t1 = year.getFullYear();
        $[1] = t1;
        $[2] = year;
    } else {
        t1 = $[1];
        year = $[2];
    }
    const currentYear = t1;
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "px-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    " © ",
                    currentYear
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-year.jsx",
                lineNumber: 25,
                columnNumber: 32
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-year.jsx",
            lineNumber: 25,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c = FooterYear;
var _c;
__turbopack_context__.k.register(_c, "FooterYear");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-policies.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterPolicies
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// NextJS
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$link$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/custom/sg-link.jsx [app-client] (ecmascript)");
;
;
;
;
;
function FooterPolicies() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "40eeee8c1258afd4261e91838af8e4409972dc86b2accbc153cc329aa9f9c78e") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "40eeee8c1258afd4261e91838af8e4409972dc86b2accbc153cc329aa9f9c78e";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [
            {
                id: 4,
                name: "Privacy Policy",
                href: "/privacy-policy"
            },
            {
                id: 5,
                name: "Terms & Conditions",
                href: "/terms-and-conditions"
            },
            {
                id: 6,
                name: "Deliveries & Returns",
                href: "./delivery-and-returns"
            }
        ];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const policyPages = t0;
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "flex flex-col md:flex-row gap-2 md:gap-6",
            children: policyPages?.map(_FooterPoliciesAnonymous)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-policies.jsx",
            lineNumber: 37,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
}
_c = FooterPolicies;
function _FooterPoliciesAnonymous(page) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "relative md:not-last:after:content-[''] md:after:absolute after:-right-3.5 after:w-0.5 not-last:after:h-full after:bg-white",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$custom$2f$sg$2d$link$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            variant: "white",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: page.href,
                title: page.name,
                children: page.name
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-policies.jsx",
                lineNumber: 45,
                columnNumber: 191
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-policies.jsx",
            lineNumber: 45,
            columnNumber: 164
        }, this)
    }, page.id, false, {
        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-policies.jsx",
        lineNumber: 45,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "FooterPolicies");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// React
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// Components
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$footer$2d$newsletter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-newsletter.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$footer$2d$services$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-services.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$footer$2d$gallery$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer-gallery.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$about$2f$footer$2d$about$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-about.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$about$2f$footer$2d$contact$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-contact.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$about$2f$footer$2d$socials$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/about/footer-socials.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$end$2f$footer$2d$year$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-year.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$end$2f$footer$2d$policies$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/end/footer-policies.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$spinner$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/spinner.jsx [app-client] (ecmascript)");
'use client';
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
;
function FooterClient(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(27);
    if ($[0] !== "c0356749bfcde44da6a6406dcba1d98d9dc9d66678bac8890fb2713a2c7fbd41") {
        for(let $i = 0; $i < 27; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c0356749bfcde44da6a6406dcba1d98d9dc9d66678bac8890fb2713a2c7fbd41";
    }
    const { services, gallery, footer, socials } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$spinner$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Spinner"], {}, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$footer$2d$newsletter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "gsap-newsletter"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 39,
            columnNumber: 10
        }, this);
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== services) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$footer$2d$services$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            services: services
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 46,
            columnNumber: 10
        }, this);
        $[3] = services;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== gallery) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$footer$2d$gallery$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            gallery: gallery
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 54,
            columnNumber: 10
        }, this);
        $[5] = gallery;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    let t6;
    if ($[7] !== footer) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$about$2f$footer$2d$about$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            footer: footer
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 63,
            columnNumber: 10
        }, this);
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$about$2f$footer$2d$contact$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            footer: footer
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 64,
            columnNumber: 10
        }, this);
        $[7] = footer;
        $[8] = t5;
        $[9] = t6;
    } else {
        t5 = $[8];
        t6 = $[9];
    }
    let t7;
    if ($[10] !== footer || $[11] !== socials) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$about$2f$footer$2d$socials$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            footer: footer,
            socials: socials
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 74,
            columnNumber: 10
        }, this);
        $[10] = footer;
        $[11] = socials;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== t5 || $[14] !== t6 || $[15] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "grid grid-cols-1 md:grid-cols-4 gap-8",
            children: [
                t5,
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 83,
            columnNumber: 10
        }, this);
        $[13] = t5;
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== footer) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$end$2f$footer$2d$year$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            footer: footer
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 93,
            columnNumber: 10
        }, this);
        $[17] = footer;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$footer$2f$client$2f$end$2f$footer$2d$policies$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 101,
            columnNumber: 11
        }, this);
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-black text-white py-6 text-sm",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "flex flex-col md:flex-row justify-between items-start gap-3",
                children: [
                    t9,
                    t10
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
                lineNumber: 108,
                columnNumber: 61
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 108,
            columnNumber: 11
        }, this);
        $[20] = t9;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    let t12;
    if ($[22] !== t11 || $[23] !== t3 || $[24] !== t4 || $[25] !== t8) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: t1,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "space-y-10 bg-(--sg-locator)",
                children: [
                    t2,
                    t3,
                    t4,
                    t8,
                    t11
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
                lineNumber: 116,
                columnNumber: 35
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/footer/client/footer.jsx",
            lineNumber: 116,
            columnNumber: 11
        }, this);
        $[22] = t11;
        $[23] = t3;
        $[24] = t4;
        $[25] = t8;
        $[26] = t12;
    } else {
        t12 = $[26];
    }
    return t12;
}
_c = FooterClient;
var _c;
__turbopack_context__.k.register(_c, "FooterClient");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/NavLinks.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NavLinks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/cn/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function NavLinks(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(7);
    if ($[0] !== "25d00091a980ddf7b409bb3e9f23d0f9a4ad13ecaf24c7c7a1a802d729150c0e") {
        for(let $i = 0; $i < 7; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "25d00091a980ddf7b409bb3e9f23d0f9a4ad13ecaf24c7c7a1a802d729150c0e";
    }
    let props;
    if ($[1] !== t0) {
        ({ ...props } = t0);
        $[1] = t0;
        $[2] = props;
    } else {
        props = $[2];
    }
    let t1;
    if ($[3] !== props.children || $[4] !== props.className || $[5] !== props.href) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: props.href,
                className: props.className,
                prefetch: true,
                children: props.children
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/NavLinks.tsx",
                lineNumber: 33,
                columnNumber: 30
            }, void 0),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ActiveLink, {
                href: props.href,
                className: props.className,
                children: props.children
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/NavLinks.tsx",
                lineNumber: 33,
                columnNumber: 123
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/NavLinks.tsx",
            lineNumber: 33,
            columnNumber: 10
        }, this);
        $[3] = props.children;
        $[4] = props.className;
        $[5] = props.href;
        $[6] = t1;
    } else {
        t1 = $[6];
    }
    return t1;
}
_c = NavLinks;
function ActiveLink(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "25d00091a980ddf7b409bb3e9f23d0f9a4ad13ecaf24c7c7a1a802d729150c0e") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "25d00091a980ddf7b409bb3e9f23d0f9a4ad13ecaf24c7c7a1a802d729150c0e";
    }
    const { ...props } = t0;
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const T0 = __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
    const t1 = true;
    const t2 = props.href;
    const t3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("nav-link", props.className, pathname === props.href && "nav-active-link");
    let t4;
    if ($[1] !== T0 || $[2] !== props.children || $[3] !== props.href || $[4] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            prefetch: t1,
            href: t2,
            className: t3,
            children: props.children
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/NavLinks.tsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[1] = T0;
        $[2] = props.children;
        $[3] = props.href;
        $[4] = t3;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    return t4;
}
_s(ActiveLink, "xbyQPtUVMO7MNj7WjJlpdWqRcTo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c1 = ActiveLink;
var _c, _c1;
__turbopack_context__.k.register(_c, "NavLinks");
__turbopack_context__.k.register(_c1, "ActiveLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/routes.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "footerPolicyNav",
    ()=>footerPolicyNav,
    "homeSiteNav",
    ()=>homeSiteNav,
    "routes",
    ()=>routes,
    "siteNavigation",
    ()=>siteNavigation
]);
const routes = {
    home: ()=>'/',
    about: ()=>'/about',
    shop: ()=>'/shop',
    cart: ()=>'/',
    delivery_and_returns: ()=>'/delivery-and-returns',
    privacy_policy: ()=>'/privacy-policy',
    tcs: ()=>'terms-and-consitions'
};
const siteNavigation = [
    {
        label: 'Home',
        href: routes.home(),
        target: '_self',
        location: [
            'Site Nav'
        ]
    },
    {
        label: 'About',
        href: routes.about(),
        target: '_self'
    },
    {
        label: 'Shop',
        href: routes.shop(),
        target: '_self',
        location: [
            'Site Nav'
        ]
    },
    {
        label: 'Cart',
        href: routes.cart(),
        target: '_self',
        location: [
            'Site Nav',
            'Cart'
        ]
    },
    {
        label: 'Delivery & Returns',
        href: routes.delivery_and_returns(),
        target: '_self',
        location: [
            'Footer'
        ]
    },
    {
        label: 'Privacy Policy',
        href: routes.privacy_policy(),
        target: '_self',
        location: [
            'Footer'
        ]
    },
    {
        label: 'Terms & Conditions',
        href: routes.tcs(),
        target: '_self',
        location: [
            'Footer'
        ]
    }
];
const homeSiteNav = siteNavigation?.filter((i)=>i.location?.includes('Site Nav')) ?? [];
const footerPolicyNav = siteNavigation?.filter((i)=>i.location?.includes('Footer')) ?? [];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MobileNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/ui/drawer.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/lib/routes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$navigation$2f$NavLinks$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/NavLinks.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SquareMenu$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/square-menu.js [app-client] (ecmascript) <export default as SquareMenu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/React Projects/secret-garden-clone/node_modules/next/navigation.js [app-client] (ecmascript)");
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
function MobileNav() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "b95309c32a3b94d16e4ac31e8a7ff3e9fca8a661c55ca96f7c8008f0b531f46d") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "b95309c32a3b94d16e4ac31e8a7ff3e9fca8a661c55ca96f7c8008f0b531f46d";
    }
    const [openNav, setOpenNav] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "MobileNav[useEffect()]": ()=>{
                setOpenNav(false);
            }
        })["MobileNav[useEffect()]"];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] !== pathname) {
        t1 = [
            pathname
        ];
        $[2] = pathname;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerTrigger"], {
            "aria-label": "Open menu",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SquareMenu$3e$__["SquareMenu"], {
                "aria-hidden": true,
                className: "size-8 stroke-sg-900"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
                lineNumber: 42,
                columnNumber: 48
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
            lineNumber: 42,
            columnNumber: 10
        }, this);
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerTitle"], {
            children: "Secret Garden"
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
            lineNumber: 49,
            columnNumber: 10
        }, this);
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerHeader"], {
            className: "flex flex-row items-center justify-between",
            children: [
                t3,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerClose"], {
                    "aria-label": "Close menu",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
                        lineNumber: 56,
                        columnNumber: 120
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
                    lineNumber: 56,
                    columnNumber: 83
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
            lineNumber: 56,
            columnNumber: 10
        }, this);
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DrawerContent"], {
            className: "flex flex-col",
            "aria-describedby": undefined,
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "flex-1 flex flex-col justify-center items-center gap-4",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["homeSiteNav"].map(_MobileNavHomeSiteNavMap)
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
                    lineNumber: 63,
                    columnNumber: 84
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
            lineNumber: 63,
            columnNumber: 10
        }, this);
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] !== openNav) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "block md:hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$ui$2f$drawer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Drawer"], {
                direction: "right",
                open: openNav,
                onOpenChange: setOpenNav,
                children: [
                    t2,
                    t5
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
                lineNumber: 70,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
            lineNumber: 70,
            columnNumber: 10
        }, this);
        $[8] = openNav;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    return t6;
}
_s(MobileNav, "b1MNozQk4hvAE1/prE0NhMH4QQg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = MobileNav;
function _MobileNavHomeSiteNavMap(i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$React__Projects$2f$secret$2d$garden$2d$clone$2f$components$2f$navigation$2f$NavLinks$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: i.href,
            children: i.label
        }, void 0, false, {
            fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
            lineNumber: 79,
            columnNumber: 28
        }, this)
    }, i.label, false, {
        fileName: "[project]/OneDrive/Desktop/React Projects/secret-garden-clone/components/navigation/MobileNav.tsx",
        lineNumber: 79,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "MobileNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=OneDrive_Desktop_React%20Projects_secret-garden-clone_e308b8e5._.js.map