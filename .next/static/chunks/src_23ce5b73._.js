(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/hooks/use-toast.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "reducer": (()=>reducer),
    "toast": (()=>toast),
    "useToast": (()=>useToast)
});
// Inspired by react-hot-toast library
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: "ADD_TOAST",
    UPDATE_TOAST: "UPDATE_TOAST",
    DISMISS_TOAST: "DISMISS_TOAST",
    REMOVE_TOAST: "REMOVE_TOAST"
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: "REMOVE_TOAST",
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case "ADD_TOAST":
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case "UPDATE_TOAST":
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case "DISMISS_TOAST":
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case "REMOVE_TOAST":
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast({ ...props }) {
    const id = genId();
    const update = (props)=>dispatch({
            type: "UPDATE_TOAST",
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: "DISMISS_TOAST",
            toastId: id
        });
    dispatch({
        type: "ADD_TOAST",
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(memoryState);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: "DISMISS_TOAST",
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/utils.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "cn": (()=>cn)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/toast.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Toast": (()=>Toast),
    "ToastAction": (()=>ToastAction),
    "ToastClose": (()=>ToastClose),
    "ToastDescription": (()=>ToastDescription),
    "ToastProvider": (()=>ToastProvider),
    "ToastTitle": (()=>ToastTitle),
    "ToastViewport": (()=>ToastViewport)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
const ToastProvider = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const ToastViewport = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, this));
_c1 = ToastViewport;
ToastViewport.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"].displayName;
const toastVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
const Toast = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = ({ className, variant, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(toastVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
});
_c3 = Toast;
Toast.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ToastAction = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 62,
        columnNumber: 3
    }, this));
_c5 = ToastAction;
ToastAction.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"].displayName;
const ToastClose = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", className),
        "toast-close": "",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/toast.tsx",
            lineNumber: 86,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 77,
        columnNumber: 3
    }, this));
_c7 = ToastClose;
ToastClose.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"].displayName;
const ToastTitle = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm font-semibold", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 95,
        columnNumber: 3
    }, this));
_c9 = ToastTitle;
ToastTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const ToastDescription = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm opacity-90", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 107,
        columnNumber: 3
    }, this));
_c11 = ToastDescription;
ToastDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ToastViewport$React.forwardRef");
__turbopack_context__.k.register(_c1, "ToastViewport");
__turbopack_context__.k.register(_c2, "Toast$React.forwardRef");
__turbopack_context__.k.register(_c3, "Toast");
__turbopack_context__.k.register(_c4, "ToastAction$React.forwardRef");
__turbopack_context__.k.register(_c5, "ToastAction");
__turbopack_context__.k.register(_c6, "ToastClose$React.forwardRef");
__turbopack_context__.k.register(_c7, "ToastClose");
__turbopack_context__.k.register(_c8, "ToastTitle$React.forwardRef");
__turbopack_context__.k.register(_c9, "ToastTitle");
__turbopack_context__.k.register(_c10, "ToastDescription$React.forwardRef");
__turbopack_context__.k.register(_c11, "ToastDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/toaster.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Toaster": (()=>Toaster)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/toast.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Toaster() {
    _s();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastProvider"], {
        children: [
            toasts.map(function({ id, title, description, action, ...props }) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toast"], {
                    ...props,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-1",
                            children: [
                                title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastTitle"], {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/toaster.tsx",
                                    lineNumber: 22,
                                    columnNumber: 25
                                }, this),
                                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastDescription"], {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/toaster.tsx",
                                    lineNumber: 24,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/toaster.tsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this),
                        action,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastClose"], {}, void 0, false, {
                            fileName: "[project]/src/components/ui/toaster.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/src/components/ui/toaster.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastViewport"], {}, void 0, false, {
                fileName: "[project]/src/components/ui/toaster.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/toaster.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Toaster, "1YTCnXrq2qRowe0H/LBWLjtXoYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/services/data:055fdf [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"600fad5bbfbf94c2f7bf8906537eba112c063b3595":"authenticateButcher"},"src/services/sheetService.ts",""] */ __turbopack_context__.s({
    "authenticateButcher": (()=>authenticateButcher)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var authenticateButcher = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("600fad5bbfbf94c2f7bf8906537eba112c063b3595", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "authenticateButcher"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2hlZXRTZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIElNUE9SVEFOVDogVGhpcyBmaWxlIHNob3VsZCBiZSB1c2VkIG9uIHRoZSBzZXJ2ZXItc2lkZSwgZm9yIGV4YW1wbGUgaW4gTmV4dC5qcyBBUEkgcm91dGVzIG9yIGBnZXRTZXJ2ZXJTaWRlUHJvcHNgLlxuLy8gSXQgdXNlcyBBcHBsaWNhdGlvbiBEZWZhdWx0IENyZWRlbnRpYWxzIGZvciBhdXRoZW50aWNhdGlvbiBhbmQgc2hvdWxkIG5vdCBiZSBleHBvc2VkIHRvIHRoZSBjbGllbnQuXG5cbid1c2Ugc2VydmVyJztcblxuaW1wb3J0IHsgZ29vZ2xlIH0gZnJvbSAnZ29vZ2xlYXBpcyc7XG5pbXBvcnQgdHlwZSB7IEJ1dGNoZXIsIE9yZGVyLCBNZW51SXRlbSwgTWVudUNhdGVnb3J5IH0gZnJvbSAnQC9saWIvdHlwZXMnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5cbi8vIFpvZCBzY2hlbWFzIGZvciB2YWxpZGF0aW9uXG5jb25zdCBPcmRlckl0ZW1TY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBuYW1lOiB6LnN0cmluZygpLFxuICBxdWFudGl0eTogei5zdHJpbmcoKSxcbiAgY3V0VHlwZTogei5zdHJpbmcoKSxcbiAgcHJpY2U6IHoubnVtYmVyKCksXG4gIHByZXBhcmF0aW9uV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG4gIGZpbmFsV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuY29uc3QgT3JkZXJTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBjdXN0b21lcjogei5vYmplY3Qoe1xuICAgIG5hbWU6IHouc3RyaW5nKCksXG4gICAgcGhvbmU6IHouc3RyaW5nKCksXG4gICAgYWRkcmVzczogei5zdHJpbmcoKSxcbiAgICBtYXBMaW5rOiB6LnN0cmluZygpLFxuICB9KSxcbiAgYnV0Y2hlcklkOiB6LnN0cmluZygpLFxuICBidXRjaGVyTmFtZTogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxuICBpdGVtczogei5hcnJheShPcmRlckl0ZW1TY2hlbWEpLFxuICB0b3RhbFByaWNlOiB6Lm51bWJlcigpLFxuICBzdGF0dXM6IHouZW51bShbJ25ldycsICdhY2NlcHRlZCcsICdwcmVwYXJpbmcnLCAncHJlcGFyZWQnLCAncmVqZWN0ZWQnLCAncmVhZHkgdG8gcGlja3VwJ10pLFxuICByZWplY3Rpb25SZWFzb246IHouc3RyaW5nKCkub3B0aW9uYWwoKSxcbiAgY3JlYXRlZEF0OiB6LmRhdGUoKSxcbiAgcHJlcGFyYXRpb25UaW1lOiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuLy8gSGFyZGNvZGVkIGJ1dGNoZXIgY3JlZGVudGlhbHNcbmNvbnN0IGJ1dGNoZXJzOiBPbWl0PEJ1dGNoZXIsICdtZW51Jz5bXSA9IFtcbiAgICB7IGlkOiAndXNhaicsIG5hbWU6ICdVc2FqIE1lYXQgSHViJywgdXNlcm5hbWU6ICd1c2FqbWVhdGh1YicsIHBhc3N3b3JkX2JjcnlwdDogJ3VzYWpAMTIzJyB9LFxuICAgIHsgaWQ6ICdrYWsnLCBuYW1lOiAnS0FLIEZpc2ggSHViJywgdXNlcm5hbWU6ICdrYWtmaXNoaHViJywgcGFzc3dvcmRfYmNyeXB0OiAna2FrQDEyMycgfSxcbiAgICB7IGlkOiAna2Etc29ucycsIG5hbWU6ICdLQSBTb25zIEZpc2ggSHViJywgdXNlcm5hbWU6ICdrYXNvbnNmaXNoaHViJywgcGFzc3dvcmRfYmNyeXB0OiAna2Fzb25zQDEyMycgfSxcbiAgICB7IGlkOiAnYWxpZicsIG5hbWU6ICdBbGlmIEZpc2ggSHViJywgdXNlcm5hbWU6ICdhbGlmZmlzaGh1YicsIHBhc3N3b3JkX2JjcnlwdDogJ2FsaWZAMTIzJyB9LFxuICAgIHsgaWQ6ICdwa2QnLCBuYW1lOiAnUEtEIFN0YWxsJywgdXNlcm5hbWU6ICdwa2RzdGFsbCcsIHBhc3N3b3JkX2JjcnlwdDogJ3BrZEAxMjMnIH0sXG5dO1xuXG5cbmNvbnN0IGdldEF1dGggPSAoKSA9PiB7XG4gICAgcmV0dXJuIG5ldyBnb29nbGUuYXV0aC5Hb29nbGVBdXRoKHtcbiAgICAgICAgc2NvcGVzOiBbJ2h0dHBzOi8vd3d3Lmdvb2dsZWFwaXMuY29tL2F1dGgvc3ByZWFkc2hlZXRzJ10sXG4gICAgfSk7XG59O1xuXG5jb25zdCBnZXRTaGVldHNDbGllbnQgPSAoKSA9PiB7XG4gICAgY29uc3QgYXV0aCA9IGdldEF1dGgoKTtcbiAgICByZXR1cm4gZ29vZ2xlLnNoZWV0cyh7IHZlcnNpb246ICd2NCcsIGF1dGggfSk7XG59XG5cbmNvbnN0IE1FTlVfU0hFRVRfSUQgPSBwcm9jZXNzLmVudi5NRU5VX1NIRUVUX0lEO1xuY29uc3QgT1JERVJTX1NIRUVUX0lEID0gcHJvY2Vzcy5lbnYuT1JERVJTX1NIRUVUX0lEO1xuXG4vLyBBIHNpbXBsZSBpbi1tZW1vcnkgY2FjaGUgdG8gYXZvaWQgcmUtZmV0Y2hpbmcgdGhlIHNhbWUgZGF0YSB0b28gb2Z0ZW4uXG5jb25zdCBjYWNoZSA9IG5ldyBNYXA8c3RyaW5nLCB7IGRhdGE6IGFueSwgdGltZXN0YW1wOiBudW1iZXIgfT4oKTtcbmNvbnN0IENBQ0hFX1RUTCA9IDUgKiAxMDAwOyAvLyA1IHNlY29uZHNcblxuYXN5bmMgZnVuY3Rpb24gZ2V0U2hlZXREYXRhKHNoZWV0SWQ6IHN0cmluZyB8IHVuZGVmaW5lZCwgcmFuZ2U6IHN0cmluZykge1xuICAgIGlmICghc2hlZXRJZCkge1xuICAgICAgICBjb25zb2xlLndhcm4oYEEgR29vZ2xlIFNoZWV0IElEIGlzIG5vdCBzZXQgZm9yIHJhbmdlICR7cmFuZ2V9LiBSZXR1cm5pbmcgZW1wdHkgZGF0YS5gKTtcbiAgICAgICAgcmV0dXJuIFtdO1xuICAgIH1cbiAgICBjb25zdCBjYWNoZUtleSA9IGAke3NoZWV0SWR9LSR7cmFuZ2V9YDtcbiAgICBjb25zdCBjYWNoZWRFbnRyeSA9IGNhY2hlLmdldChjYWNoZUtleSk7XG4gICAgaWYgKGNhY2hlZEVudHJ5ICYmIChEYXRlLm5vdygpIC0gY2FjaGVkRW50cnkudGltZXN0YW1wIDwgQ0FDSEVfVFRMKSkge1xuICAgICAgICByZXR1cm4gY2FjaGVkRW50cnkuZGF0YTtcbiAgICB9XG5cbiAgICBjb25zdCBzaGVldHMgPSBnZXRTaGVldHNDbGllbnQoKTtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLmdldCh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBzaGVldElkLFxuICAgICAgICAgICAgcmFuZ2U6IHJhbmdlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgZGF0YSA9IHJlc3BvbnNlLmRhdGEudmFsdWVzO1xuICAgICAgICBjYWNoZS5zZXQoY2FjaGVLZXksIHsgZGF0YSwgdGltZXN0YW1wOiBEYXRlLm5vdygpIH0pO1xuICAgICAgICByZXR1cm4gZGF0YTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBjb25zb2xlLmVycm9yKGBFcnJvciBmZXRjaGluZyBzaGVldCBkYXRhIGZvciByYW5nZSAke3JhbmdlfTpgLCBlcnJvcik7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgQ291bGQgbm90IGZldGNoIGRhdGEgZnJvbSBzaGVldCBmb3IgcmFuZ2U6ICR7cmFuZ2V9YCk7XG4gICAgfVxufVxuXG5cbi8vIC0tLSBCdXRjaGVyIGFuZCBBdXRoIEZ1bmN0aW9ucyAtLS1cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRCdXRjaGVycygpOiBQcm9taXNlPE9taXQ8QnV0Y2hlciwgJ3Bhc3N3b3JkX2JjcnlwdCcgfCAnbWVudSc+W10+IHtcbiAgICByZXR1cm4gYnV0Y2hlcnMubWFwKCh7IHBhc3N3b3JkX2JjcnlwdCwgLi4udXNlciB9KSA9PiB1c2VyKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGF1dGhlbnRpY2F0ZUJ1dGNoZXIodXNlcm5hbWU6IHN0cmluZywgcGFzczogc3RyaW5nKTogUHJvbWlzZTxCdXRjaGVyIHwgbnVsbD4ge1xuICAgIGNvbnN0IGZvdW5kVXNlciA9IGJ1dGNoZXJzLmZpbmQoYiA9PiBiLnVzZXJuYW1lID09PSB1c2VybmFtZSAmJiBiLnBhc3N3b3JkX2JjcnlwdCA9PT0gcGFzcyk7XG4gICAgaWYgKGZvdW5kVXNlcikge1xuICAgICAgICAvLyBEb24ndCBzZW5kIHBhc3N3b3JkIHRvIGNsaWVudFxuICAgICAgICBjb25zdCB7IHBhc3N3b3JkX2JjcnlwdCwgLi4udXNlciB9ID0gZm91bmRVc2VyO1xuICAgICAgICByZXR1cm4gdXNlciBhcyBCdXRjaGVyO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbn1cblxuLy8gLS0tIE1lbnUgRnVuY3Rpb25zIC0tLVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0QnV0Y2hlck1lbnUoYnV0Y2hlcklkOiBzdHJpbmcpOiBQcm9taXNlPE1lbnVDYXRlZ29yeVtdPiB7XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YShNRU5VX1NIRUVUX0lELCAnTWVudUl0ZW1zIUEyOkknKTtcbiAgICBpZiAoIXJvd3MpIHJldHVybiBbXTtcblxuICAgIGNvbnN0IGl0ZW1zOiBNZW51SXRlbVtdID0gcm93c1xuICAgICAgLmZpbHRlcihyb3cgPT4gcm93WzBdID09PSBidXRjaGVySWQpIC8vIEZpbHRlciBieSBidXRjaGVySWRcbiAgICAgIC5tYXAocm93ID0+ICh7XG4gICAgICAgIG5hbWU6IHJvd1syXSxcbiAgICAgICAgbWFsYXlhbGFtOiByb3dbM10gfHwgJycsXG4gICAgICAgIG1hbmdsaXNoOiByb3dbNF0gfHwgJycsXG4gICAgICAgIGNhdGVnb3J5OiByb3dbMV0sXG4gICAgICAgIHByaWNlOiBwYXJzZUZsb2F0KHJvd1s1XSkgfHwgMCxcbiAgICAgICAgYXZhaWxhYmxlOiByb3dbNl0gPT09ICdUUlVFJyxcbiAgICAgICAgdW5pdDogcm93WzddID09PSAnbm9zJyA/ICdub3MnIDogJ3dlaWdodCcsXG4gICAgICAgIHNpemU6IFsnc21hbGwnLCAnbWVkaXVtJywgJ2JpZycsICdhbGwnXS5pbmNsdWRlcyhyb3dbOF0pID8gcm93WzhdIDogJ2FsbCcsXG4gICAgICAgIG5vc0RldGFpbHM6IHJvd1s3XSA9PT0gJ25vcycgPyB7IG1pbldlaWdodDogcGFyc2VGbG9hdChyb3dbOV0pIHx8IDAsIG1heFdlaWdodDogcGFyc2VGbG9hdChyb3dbMTBdKSB8fCAwIH0gOiB1bmRlZmluZWQsXG4gICAgICB9KSk7XG4gICAgICBcbiAgICAvLyBHcm91cCBpdGVtcyBieSBjYXRlZ29yeVxuICAgIGNvbnN0IGNhdGVnb3JpZXM6IHsgW2tleTogc3RyaW5nXTogTWVudUl0ZW1bXSB9ID0ge307XG4gICAgaXRlbXMuZm9yRWFjaChpdGVtID0+IHtcbiAgICAgICAgaWYgKCFjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldKSB7XG4gICAgICAgICAgICBjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldID0gW107XG4gICAgICAgIH1cbiAgICAgICAgY2F0ZWdvcmllc1tpdGVtLmNhdGVnb3J5XS5wdXNoKGl0ZW0pO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKGNhdGVnb3JpZXMpLm1hcChjYXRlZ29yeU5hbWUgPT4gKHtcbiAgICAgICAgbmFtZTogY2F0ZWdvcnlOYW1lLFxuICAgICAgICBpdGVtczogY2F0ZWdvcmllc1tjYXRlZ29yeU5hbWVdLFxuICAgIH0pKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZUJ1dGNoZXJNZW51KGJ1dGNoZXJJZDogc3RyaW5nLCBtZW51OiBNZW51Q2F0ZWdvcnlbXSk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghTUVOVV9TSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJNRU5VX1NIRUVUX0lEIGlzIG5vdCBzZXQuIFNraXBwaW5nIG1lbnUgdXBkYXRlLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyBUaGlzIGlzIGEgY29tcGxleCBvcGVyYXRpb24uIEEgc2ltcGxpZmllZCBhcHByb2FjaDpcbiAgICAvLyAxLiBSZWFkIGFsbCBtZW51IGl0ZW1zLlxuICAgIC8vIDIuIEZpbHRlciBvdXQgaXRlbXMgZm9yIHRoZSBjdXJyZW50IGJ1dGNoZXIuXG4gICAgLy8gMy4gQXBwZW5kIHRoZSB1cGRhdGVkIGl0ZW1zLlxuICAgIC8vIDQuIENsZWFyIHRoZSBzaGVldCByYW5nZSBmb3IgdGhhdCBidXRjaGVyIGFuZCB3cml0ZSB0aGUgbmV3IGRhdGEuXG4gICAgLy8gRm9yIHRoaXMgZXhhbXBsZSwgd2UnbGwganVzdCBsb2cgdGhlIGFjdGlvbi4gQSBmdWxsIGltcGxlbWVudGF0aW9uIHdvdWxkIGJlIG11Y2ggbW9yZSBpbnZvbHZlZC5cbiAgICBjb25zb2xlLmxvZyhgVXBkYXRpbmcgbWVudSBmb3IgYnV0Y2hlciAke2J1dGNoZXJJZH0gaW4gR29vZ2xlIFNoZWV0cy5gKTtcbiAgICBjb25zb2xlLmxvZyhKU09OLnN0cmluZ2lmeShtZW51LCBudWxsLCAyKSk7XG4gICAgLy8gSW4gYSByZWFsIGltcGxlbWVudGF0aW9uLCB5b3Ugd291bGQgdXNlIHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSBvciAuYmF0Y2hVcGRhdGVcbn1cblxuXG4vLyAtLS0gT3JkZXIgRnVuY3Rpb25zIC0tLVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0T3JkZXJzKGJ1dGNoZXJJZDogc3RyaW5nKTogUHJvbWlzZTxPcmRlcltdPiB7XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YShPUkRFUlNfU0hFRVRfSUQsICdPcmRlcnMhQTI6TScpO1xuICAgIGlmICghcm93cykgcmV0dXJuIFtdO1xuXG4gICAgcmV0dXJuIHJvd3NcbiAgICAgICAgLmZpbHRlcihyb3cgPT4gcm93WzRdID09PSBidXRjaGVySWQpIC8vIEZpbHRlciBieSBCdXRjaGVyIElEXG4gICAgICAgIC5tYXAocm93ID0+IHtcbiAgICAgICAgICAgIGxldCBpdGVtcyA9IFtdO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAvLyBBc3N1bWluZyBpdGVtcyBhcmUgc3RvcmVkIGFzIGEgSlNPTiBzdHJpbmcgaW4gYSBzaW5nbGUgY2VsbFxuICAgICAgICAgICAgICAgIGl0ZW1zID0gSlNPTi5wYXJzZShyb3dbNl0pOyBcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIEhhbmRsZSBjYXNlcyB3aGVyZSBpdCBtaWdodCBub3QgYmUgdmFsaWQgSlNPTlxuICAgICAgICAgICAgICAgIGl0ZW1zID0gW3tpZDogJ3BhcnNlLWVycicsIG5hbWU6ICdJbnZhbGlkIEl0ZW0gRGF0YScsIHF1YW50aXR5OiAnTi9BJywgY3V0VHlwZTogJ04vQScsIHByaWNlOiAwfV07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHJldHVybiBPcmRlclNjaGVtYS5wYXJzZSh7XG4gICAgICAgICAgICAgICAgaWQ6IHJvd1swXSxcbiAgICAgICAgICAgICAgICBjdXN0b21lcjoge1xuICAgICAgICAgICAgICAgICAgICBuYW1lOiByb3dbMV0sXG4gICAgICAgICAgICAgICAgICAgIHBob25lOiByb3dbMl0sXG4gICAgICAgICAgICAgICAgICAgIGFkZHJlc3M6IHJvd1szXSxcbiAgICAgICAgICAgICAgICAgICAgbWFwTGluazogJ2h0dHBzOi8vbWFwcy5nb29nbGUuY29tJywgLy8gUGxhY2Vob2xkZXJcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJJZDogcm93WzRdLFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJOYW1lOiByb3dbNV0gfHwgJycsXG4gICAgICAgICAgICAgICAgaXRlbXM6IGl0ZW1zLFxuICAgICAgICAgICAgICAgIHRvdGFsUHJpY2U6IHBhcnNlRmxvYXQocm93WzddKSB8fCAwLFxuICAgICAgICAgICAgICAgIHN0YXR1czogcm93WzhdIHx8ICduZXcnLFxuICAgICAgICAgICAgICAgIGNyZWF0ZWRBdDogbmV3IERhdGUocm93WzldKSxcbiAgICAgICAgICAgICAgICByZWplY3Rpb25SZWFzb246IHJvd1sxMF0gfHwgJycsXG4gICAgICAgICAgICAgICAgcHJlcGFyYXRpb25UaW1lOiBwYXJzZUZsb2F0KHJvd1sxMV0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlT3JkZXIob3JkZXJJZDogc3RyaW5nLCB1cGRhdGVzOiBQYXJ0aWFsPE9yZGVyPik6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghT1JERVJTX1NIRUVUX0lEKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihcIk9SREVSU19TSEVFVF9JRCBlbnZpcm9ubWVudCB2YXJpYWJsZSBub3Qgc2V0LiBDYW5ub3QgdXBkYXRlIG9yZGVyLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzaGVldHMgPSBnZXRTaGVldHNDbGllbnQoKTtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKE9SREVSU19TSEVFVF9JRCwgJ09yZGVycyFBMjpBJyk7IC8vIEdldCBhbGwgT3JkZXIgSURzXG4gICAgaWYgKCFyb3dzKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIkNvdWxkIG5vdCByZWFkIG9yZGVycyBmcm9tIHNoZWV0LlwiKTtcbiAgICB9XG4gICAgXG4gICAgY29uc3Qgcm93SW5kZXggPSByb3dzLmZpbmRJbmRleChyb3cgPT4gcm93WzBdID09PSBvcmRlcklkKTtcbiAgICBpZiAocm93SW5kZXggPT09IC0xKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3JkZXIgd2l0aCBJRCAke29yZGVySWR9IG5vdCBmb3VuZC5gKTtcbiAgICB9XG5cbiAgICBjb25zdCByb3dUb1VwZGF0ZSA9IHJvd0luZGV4ICsgMjsgLy8gKzEgZm9yIDAtaW5kZXhpbmcsICsxIGZvciBoZWFkZXIgcm93XG5cbiAgICAvLyBUaGlzIGlzIGEgc2ltcGxpZmllZCB1cGRhdGUuIEEgcm9idXN0IHNvbHV0aW9uIHdvdWxkIHJlYWQgdGhlIHJvdywgdXBkYXRlIGZpZWxkcywgYW5kIHdyaXRlIGJhY2suXG4gICAgLy8gSGVyZSwgd2UganVzdCB1cGRhdGUgc3RhdHVzIGFuZCByZWFzb24sIHdoaWNoIGFyZSBpbiBzcGVjaWZpYyBjb2x1bW5zLlxuICAgIGlmICh1cGRhdGVzLnN0YXR1cykge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IE9SREVSU19TSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUkke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW3VwZGF0ZXMuc3RhdHVzXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGlmICh1cGRhdGVzLnJlamVjdGlvblJlYXNvbikge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IE9SREVSU19TSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUske3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW3VwZGF0ZXMucmVqZWN0aW9uUmVhc29uXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgICBpZiAodXBkYXRlcy5wcmVwYXJhdGlvblRpbWUpIHtcbiAgICAgICAgIGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBPUkRFUlNfU0hFRVRfSUQsXG4gICAgICAgICAgICByYW5nZTogYE9yZGVycyFMJHtyb3dUb1VwZGF0ZX1gLFxuICAgICAgICAgICAgdmFsdWVJbnB1dE9wdGlvbjogJ1VTRVJfRU5URVJFRCcsXG4gICAgICAgICAgICByZXF1ZXN0Qm9keToge1xuICAgICAgICAgICAgICAgIHZhbHVlczogW1t1cGRhdGVzLnByZXBhcmF0aW9uVGltZV1dXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAodXBkYXRlcy5pdGVtcykge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IE9SREVSU19TSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUcke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW0pTT04uc3RyaW5naWZ5KHVwZGF0ZXMuaXRlbXMpXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIFxuICAgIC8vIENsZWFyIGNhY2hlIGZvciBvcmRlcnMgc28gbmV4dCBmZXRjaCBnZXRzIGZyZXNoIGRhdGFcbiAgICBjYWNoZS5kZWxldGUoYCR7T1JERVJTX1NIRUVUX0lEfS1PcmRlcnMhQTI6TWApO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJ5U0FrR3NCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/services/data:2f3a33 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"00d57f62e9edccaaec5e07146265653d350d7f7dd5":"getButchers"},"src/services/sheetService.ts",""] */ __turbopack_context__.s({
    "getButchers": (()=>getButchers)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getButchers = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("00d57f62e9edccaaec5e07146265653d350d7f7dd5", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getButchers"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2hlZXRTZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIElNUE9SVEFOVDogVGhpcyBmaWxlIHNob3VsZCBiZSB1c2VkIG9uIHRoZSBzZXJ2ZXItc2lkZSwgZm9yIGV4YW1wbGUgaW4gTmV4dC5qcyBBUEkgcm91dGVzIG9yIGBnZXRTZXJ2ZXJTaWRlUHJvcHNgLlxuLy8gSXQgdXNlcyBBcHBsaWNhdGlvbiBEZWZhdWx0IENyZWRlbnRpYWxzIGZvciBhdXRoZW50aWNhdGlvbiBhbmQgc2hvdWxkIG5vdCBiZSBleHBvc2VkIHRvIHRoZSBjbGllbnQuXG5cbid1c2Ugc2VydmVyJztcblxuaW1wb3J0IHsgZ29vZ2xlIH0gZnJvbSAnZ29vZ2xlYXBpcyc7XG5pbXBvcnQgdHlwZSB7IEJ1dGNoZXIsIE9yZGVyLCBNZW51SXRlbSwgTWVudUNhdGVnb3J5IH0gZnJvbSAnQC9saWIvdHlwZXMnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5cbi8vIFpvZCBzY2hlbWFzIGZvciB2YWxpZGF0aW9uXG5jb25zdCBPcmRlckl0ZW1TY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBuYW1lOiB6LnN0cmluZygpLFxuICBxdWFudGl0eTogei5zdHJpbmcoKSxcbiAgY3V0VHlwZTogei5zdHJpbmcoKSxcbiAgcHJpY2U6IHoubnVtYmVyKCksXG4gIHByZXBhcmF0aW9uV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG4gIGZpbmFsV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuY29uc3QgT3JkZXJTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBjdXN0b21lcjogei5vYmplY3Qoe1xuICAgIG5hbWU6IHouc3RyaW5nKCksXG4gICAgcGhvbmU6IHouc3RyaW5nKCksXG4gICAgYWRkcmVzczogei5zdHJpbmcoKSxcbiAgICBtYXBMaW5rOiB6LnN0cmluZygpLFxuICB9KSxcbiAgYnV0Y2hlcklkOiB6LnN0cmluZygpLFxuICBidXRjaGVyTmFtZTogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxuICBpdGVtczogei5hcnJheShPcmRlckl0ZW1TY2hlbWEpLFxuICB0b3RhbFByaWNlOiB6Lm51bWJlcigpLFxuICBzdGF0dXM6IHouZW51bShbJ25ldycsICdhY2NlcHRlZCcsICdwcmVwYXJpbmcnLCAncHJlcGFyZWQnLCAncmVqZWN0ZWQnLCAncmVhZHkgdG8gcGlja3VwJ10pLFxuICByZWplY3Rpb25SZWFzb246IHouc3RyaW5nKCkub3B0aW9uYWwoKSxcbiAgY3JlYXRlZEF0OiB6LmRhdGUoKSxcbiAgcHJlcGFyYXRpb25UaW1lOiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuLy8gSGFyZGNvZGVkIGJ1dGNoZXIgY3JlZGVudGlhbHNcbmNvbnN0IGJ1dGNoZXJzOiBPbWl0PEJ1dGNoZXIsICdtZW51Jz5bXSA9IFtcbiAgICB7IGlkOiAndXNhaicsIG5hbWU6ICdVc2FqIE1lYXQgSHViJywgdXNlcm5hbWU6ICd1c2FqbWVhdGh1YicsIHBhc3N3b3JkX2JjcnlwdDogJ3VzYWpAMTIzJyB9LFxuICAgIHsgaWQ6ICdrYWsnLCBuYW1lOiAnS0FLIEZpc2ggSHViJywgdXNlcm5hbWU6ICdrYWtmaXNoaHViJywgcGFzc3dvcmRfYmNyeXB0OiAna2FrQDEyMycgfSxcbiAgICB7IGlkOiAna2Etc29ucycsIG5hbWU6ICdLQSBTb25zIEZpc2ggSHViJywgdXNlcm5hbWU6ICdrYXNvbnNmaXNoaHViJywgcGFzc3dvcmRfYmNyeXB0OiAna2Fzb25zQDEyMycgfSxcbiAgICB7IGlkOiAnYWxpZicsIG5hbWU6ICdBbGlmIEZpc2ggSHViJywgdXNlcm5hbWU6ICdhbGlmZmlzaGh1YicsIHBhc3N3b3JkX2JjcnlwdDogJ2FsaWZAMTIzJyB9LFxuICAgIHsgaWQ6ICdwa2QnLCBuYW1lOiAnUEtEIFN0YWxsJywgdXNlcm5hbWU6ICdwa2RzdGFsbCcsIHBhc3N3b3JkX2JjcnlwdDogJ3BrZEAxMjMnIH0sXG5dO1xuXG5cbmNvbnN0IGdldEF1dGggPSAoKSA9PiB7XG4gICAgcmV0dXJuIG5ldyBnb29nbGUuYXV0aC5Hb29nbGVBdXRoKHtcbiAgICAgICAgc2NvcGVzOiBbJ2h0dHBzOi8vd3d3Lmdvb2dsZWFwaXMuY29tL2F1dGgvc3ByZWFkc2hlZXRzJ10sXG4gICAgfSk7XG59O1xuXG5jb25zdCBnZXRTaGVldHNDbGllbnQgPSAoKSA9PiB7XG4gICAgY29uc3QgYXV0aCA9IGdldEF1dGgoKTtcbiAgICByZXR1cm4gZ29vZ2xlLnNoZWV0cyh7IHZlcnNpb246ICd2NCcsIGF1dGggfSk7XG59XG5cbmNvbnN0IE1FTlVfU0hFRVRfSUQgPSBwcm9jZXNzLmVudi5NRU5VX1NIRUVUX0lEO1xuY29uc3QgT1JERVJTX1NIRUVUX0lEID0gcHJvY2Vzcy5lbnYuT1JERVJTX1NIRUVUX0lEO1xuXG4vLyBBIHNpbXBsZSBpbi1tZW1vcnkgY2FjaGUgdG8gYXZvaWQgcmUtZmV0Y2hpbmcgdGhlIHNhbWUgZGF0YSB0b28gb2Z0ZW4uXG5jb25zdCBjYWNoZSA9IG5ldyBNYXA8c3RyaW5nLCB7IGRhdGE6IGFueSwgdGltZXN0YW1wOiBudW1iZXIgfT4oKTtcbmNvbnN0IENBQ0hFX1RUTCA9IDUgKiAxMDAwOyAvLyA1IHNlY29uZHNcblxuYXN5bmMgZnVuY3Rpb24gZ2V0U2hlZXREYXRhKHNoZWV0SWQ6IHN0cmluZyB8IHVuZGVmaW5lZCwgcmFuZ2U6IHN0cmluZykge1xuICAgIGlmICghc2hlZXRJZCkge1xuICAgICAgICBjb25zb2xlLndhcm4oYEEgR29vZ2xlIFNoZWV0IElEIGlzIG5vdCBzZXQgZm9yIHJhbmdlICR7cmFuZ2V9LiBSZXR1cm5pbmcgZW1wdHkgZGF0YS5gKTtcbiAgICAgICAgcmV0dXJuIFtdO1xuICAgIH1cbiAgICBjb25zdCBjYWNoZUtleSA9IGAke3NoZWV0SWR9LSR7cmFuZ2V9YDtcbiAgICBjb25zdCBjYWNoZWRFbnRyeSA9IGNhY2hlLmdldChjYWNoZUtleSk7XG4gICAgaWYgKGNhY2hlZEVudHJ5ICYmIChEYXRlLm5vdygpIC0gY2FjaGVkRW50cnkudGltZXN0YW1wIDwgQ0FDSEVfVFRMKSkge1xuICAgICAgICByZXR1cm4gY2FjaGVkRW50cnkuZGF0YTtcbiAgICB9XG5cbiAgICBjb25zdCBzaGVldHMgPSBnZXRTaGVldHNDbGllbnQoKTtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLmdldCh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBzaGVldElkLFxuICAgICAgICAgICAgcmFuZ2U6IHJhbmdlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgZGF0YSA9IHJlc3BvbnNlLmRhdGEudmFsdWVzO1xuICAgICAgICBjYWNoZS5zZXQoY2FjaGVLZXksIHsgZGF0YSwgdGltZXN0YW1wOiBEYXRlLm5vdygpIH0pO1xuICAgICAgICByZXR1cm4gZGF0YTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBjb25zb2xlLmVycm9yKGBFcnJvciBmZXRjaGluZyBzaGVldCBkYXRhIGZvciByYW5nZSAke3JhbmdlfTpgLCBlcnJvcik7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgQ291bGQgbm90IGZldGNoIGRhdGEgZnJvbSBzaGVldCBmb3IgcmFuZ2U6ICR7cmFuZ2V9YCk7XG4gICAgfVxufVxuXG5cbi8vIC0tLSBCdXRjaGVyIGFuZCBBdXRoIEZ1bmN0aW9ucyAtLS1cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRCdXRjaGVycygpOiBQcm9taXNlPE9taXQ8QnV0Y2hlciwgJ3Bhc3N3b3JkX2JjcnlwdCcgfCAnbWVudSc+W10+IHtcbiAgICByZXR1cm4gYnV0Y2hlcnMubWFwKCh7IHBhc3N3b3JkX2JjcnlwdCwgLi4udXNlciB9KSA9PiB1c2VyKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGF1dGhlbnRpY2F0ZUJ1dGNoZXIodXNlcm5hbWU6IHN0cmluZywgcGFzczogc3RyaW5nKTogUHJvbWlzZTxCdXRjaGVyIHwgbnVsbD4ge1xuICAgIGNvbnN0IGZvdW5kVXNlciA9IGJ1dGNoZXJzLmZpbmQoYiA9PiBiLnVzZXJuYW1lID09PSB1c2VybmFtZSAmJiBiLnBhc3N3b3JkX2JjcnlwdCA9PT0gcGFzcyk7XG4gICAgaWYgKGZvdW5kVXNlcikge1xuICAgICAgICAvLyBEb24ndCBzZW5kIHBhc3N3b3JkIHRvIGNsaWVudFxuICAgICAgICBjb25zdCB7IHBhc3N3b3JkX2JjcnlwdCwgLi4udXNlciB9ID0gZm91bmRVc2VyO1xuICAgICAgICByZXR1cm4gdXNlciBhcyBCdXRjaGVyO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbn1cblxuLy8gLS0tIE1lbnUgRnVuY3Rpb25zIC0tLVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0QnV0Y2hlck1lbnUoYnV0Y2hlcklkOiBzdHJpbmcpOiBQcm9taXNlPE1lbnVDYXRlZ29yeVtdPiB7XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YShNRU5VX1NIRUVUX0lELCAnTWVudUl0ZW1zIUEyOkknKTtcbiAgICBpZiAoIXJvd3MpIHJldHVybiBbXTtcblxuICAgIGNvbnN0IGl0ZW1zOiBNZW51SXRlbVtdID0gcm93c1xuICAgICAgLmZpbHRlcihyb3cgPT4gcm93WzBdID09PSBidXRjaGVySWQpIC8vIEZpbHRlciBieSBidXRjaGVySWRcbiAgICAgIC5tYXAocm93ID0+ICh7XG4gICAgICAgIG5hbWU6IHJvd1syXSxcbiAgICAgICAgbWFsYXlhbGFtOiByb3dbM10gfHwgJycsXG4gICAgICAgIG1hbmdsaXNoOiByb3dbNF0gfHwgJycsXG4gICAgICAgIGNhdGVnb3J5OiByb3dbMV0sXG4gICAgICAgIHByaWNlOiBwYXJzZUZsb2F0KHJvd1s1XSkgfHwgMCxcbiAgICAgICAgYXZhaWxhYmxlOiByb3dbNl0gPT09ICdUUlVFJyxcbiAgICAgICAgdW5pdDogcm93WzddID09PSAnbm9zJyA/ICdub3MnIDogJ3dlaWdodCcsXG4gICAgICAgIHNpemU6IFsnc21hbGwnLCAnbWVkaXVtJywgJ2JpZycsICdhbGwnXS5pbmNsdWRlcyhyb3dbOF0pID8gcm93WzhdIDogJ2FsbCcsXG4gICAgICAgIG5vc0RldGFpbHM6IHJvd1s3XSA9PT0gJ25vcycgPyB7IG1pbldlaWdodDogcGFyc2VGbG9hdChyb3dbOV0pIHx8IDAsIG1heFdlaWdodDogcGFyc2VGbG9hdChyb3dbMTBdKSB8fCAwIH0gOiB1bmRlZmluZWQsXG4gICAgICB9KSk7XG4gICAgICBcbiAgICAvLyBHcm91cCBpdGVtcyBieSBjYXRlZ29yeVxuICAgIGNvbnN0IGNhdGVnb3JpZXM6IHsgW2tleTogc3RyaW5nXTogTWVudUl0ZW1bXSB9ID0ge307XG4gICAgaXRlbXMuZm9yRWFjaChpdGVtID0+IHtcbiAgICAgICAgaWYgKCFjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldKSB7XG4gICAgICAgICAgICBjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldID0gW107XG4gICAgICAgIH1cbiAgICAgICAgY2F0ZWdvcmllc1tpdGVtLmNhdGVnb3J5XS5wdXNoKGl0ZW0pO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKGNhdGVnb3JpZXMpLm1hcChjYXRlZ29yeU5hbWUgPT4gKHtcbiAgICAgICAgbmFtZTogY2F0ZWdvcnlOYW1lLFxuICAgICAgICBpdGVtczogY2F0ZWdvcmllc1tjYXRlZ29yeU5hbWVdLFxuICAgIH0pKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZUJ1dGNoZXJNZW51KGJ1dGNoZXJJZDogc3RyaW5nLCBtZW51OiBNZW51Q2F0ZWdvcnlbXSk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghTUVOVV9TSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJNRU5VX1NIRUVUX0lEIGlzIG5vdCBzZXQuIFNraXBwaW5nIG1lbnUgdXBkYXRlLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyBUaGlzIGlzIGEgY29tcGxleCBvcGVyYXRpb24uIEEgc2ltcGxpZmllZCBhcHByb2FjaDpcbiAgICAvLyAxLiBSZWFkIGFsbCBtZW51IGl0ZW1zLlxuICAgIC8vIDIuIEZpbHRlciBvdXQgaXRlbXMgZm9yIHRoZSBjdXJyZW50IGJ1dGNoZXIuXG4gICAgLy8gMy4gQXBwZW5kIHRoZSB1cGRhdGVkIGl0ZW1zLlxuICAgIC8vIDQuIENsZWFyIHRoZSBzaGVldCByYW5nZSBmb3IgdGhhdCBidXRjaGVyIGFuZCB3cml0ZSB0aGUgbmV3IGRhdGEuXG4gICAgLy8gRm9yIHRoaXMgZXhhbXBsZSwgd2UnbGwganVzdCBsb2cgdGhlIGFjdGlvbi4gQSBmdWxsIGltcGxlbWVudGF0aW9uIHdvdWxkIGJlIG11Y2ggbW9yZSBpbnZvbHZlZC5cbiAgICBjb25zb2xlLmxvZyhgVXBkYXRpbmcgbWVudSBmb3IgYnV0Y2hlciAke2J1dGNoZXJJZH0gaW4gR29vZ2xlIFNoZWV0cy5gKTtcbiAgICBjb25zb2xlLmxvZyhKU09OLnN0cmluZ2lmeShtZW51LCBudWxsLCAyKSk7XG4gICAgLy8gSW4gYSByZWFsIGltcGxlbWVudGF0aW9uLCB5b3Ugd291bGQgdXNlIHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSBvciAuYmF0Y2hVcGRhdGVcbn1cblxuXG4vLyAtLS0gT3JkZXIgRnVuY3Rpb25zIC0tLVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0T3JkZXJzKGJ1dGNoZXJJZDogc3RyaW5nKTogUHJvbWlzZTxPcmRlcltdPiB7XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YShPUkRFUlNfU0hFRVRfSUQsICdPcmRlcnMhQTI6TScpO1xuICAgIGlmICghcm93cykgcmV0dXJuIFtdO1xuXG4gICAgcmV0dXJuIHJvd3NcbiAgICAgICAgLmZpbHRlcihyb3cgPT4gcm93WzRdID09PSBidXRjaGVySWQpIC8vIEZpbHRlciBieSBCdXRjaGVyIElEXG4gICAgICAgIC5tYXAocm93ID0+IHtcbiAgICAgICAgICAgIGxldCBpdGVtcyA9IFtdO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAvLyBBc3N1bWluZyBpdGVtcyBhcmUgc3RvcmVkIGFzIGEgSlNPTiBzdHJpbmcgaW4gYSBzaW5nbGUgY2VsbFxuICAgICAgICAgICAgICAgIGl0ZW1zID0gSlNPTi5wYXJzZShyb3dbNl0pOyBcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIEhhbmRsZSBjYXNlcyB3aGVyZSBpdCBtaWdodCBub3QgYmUgdmFsaWQgSlNPTlxuICAgICAgICAgICAgICAgIGl0ZW1zID0gW3tpZDogJ3BhcnNlLWVycicsIG5hbWU6ICdJbnZhbGlkIEl0ZW0gRGF0YScsIHF1YW50aXR5OiAnTi9BJywgY3V0VHlwZTogJ04vQScsIHByaWNlOiAwfV07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHJldHVybiBPcmRlclNjaGVtYS5wYXJzZSh7XG4gICAgICAgICAgICAgICAgaWQ6IHJvd1swXSxcbiAgICAgICAgICAgICAgICBjdXN0b21lcjoge1xuICAgICAgICAgICAgICAgICAgICBuYW1lOiByb3dbMV0sXG4gICAgICAgICAgICAgICAgICAgIHBob25lOiByb3dbMl0sXG4gICAgICAgICAgICAgICAgICAgIGFkZHJlc3M6IHJvd1szXSxcbiAgICAgICAgICAgICAgICAgICAgbWFwTGluazogJ2h0dHBzOi8vbWFwcy5nb29nbGUuY29tJywgLy8gUGxhY2Vob2xkZXJcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJJZDogcm93WzRdLFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJOYW1lOiByb3dbNV0gfHwgJycsXG4gICAgICAgICAgICAgICAgaXRlbXM6IGl0ZW1zLFxuICAgICAgICAgICAgICAgIHRvdGFsUHJpY2U6IHBhcnNlRmxvYXQocm93WzddKSB8fCAwLFxuICAgICAgICAgICAgICAgIHN0YXR1czogcm93WzhdIHx8ICduZXcnLFxuICAgICAgICAgICAgICAgIGNyZWF0ZWRBdDogbmV3IERhdGUocm93WzldKSxcbiAgICAgICAgICAgICAgICByZWplY3Rpb25SZWFzb246IHJvd1sxMF0gfHwgJycsXG4gICAgICAgICAgICAgICAgcHJlcGFyYXRpb25UaW1lOiBwYXJzZUZsb2F0KHJvd1sxMV0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlT3JkZXIob3JkZXJJZDogc3RyaW5nLCB1cGRhdGVzOiBQYXJ0aWFsPE9yZGVyPik6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghT1JERVJTX1NIRUVUX0lEKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihcIk9SREVSU19TSEVFVF9JRCBlbnZpcm9ubWVudCB2YXJpYWJsZSBub3Qgc2V0LiBDYW5ub3QgdXBkYXRlIG9yZGVyLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzaGVldHMgPSBnZXRTaGVldHNDbGllbnQoKTtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKE9SREVSU19TSEVFVF9JRCwgJ09yZGVycyFBMjpBJyk7IC8vIEdldCBhbGwgT3JkZXIgSURzXG4gICAgaWYgKCFyb3dzKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIkNvdWxkIG5vdCByZWFkIG9yZGVycyBmcm9tIHNoZWV0LlwiKTtcbiAgICB9XG4gICAgXG4gICAgY29uc3Qgcm93SW5kZXggPSByb3dzLmZpbmRJbmRleChyb3cgPT4gcm93WzBdID09PSBvcmRlcklkKTtcbiAgICBpZiAocm93SW5kZXggPT09IC0xKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3JkZXIgd2l0aCBJRCAke29yZGVySWR9IG5vdCBmb3VuZC5gKTtcbiAgICB9XG5cbiAgICBjb25zdCByb3dUb1VwZGF0ZSA9IHJvd0luZGV4ICsgMjsgLy8gKzEgZm9yIDAtaW5kZXhpbmcsICsxIGZvciBoZWFkZXIgcm93XG5cbiAgICAvLyBUaGlzIGlzIGEgc2ltcGxpZmllZCB1cGRhdGUuIEEgcm9idXN0IHNvbHV0aW9uIHdvdWxkIHJlYWQgdGhlIHJvdywgdXBkYXRlIGZpZWxkcywgYW5kIHdyaXRlIGJhY2suXG4gICAgLy8gSGVyZSwgd2UganVzdCB1cGRhdGUgc3RhdHVzIGFuZCByZWFzb24sIHdoaWNoIGFyZSBpbiBzcGVjaWZpYyBjb2x1bW5zLlxuICAgIGlmICh1cGRhdGVzLnN0YXR1cykge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IE9SREVSU19TSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUkke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW3VwZGF0ZXMuc3RhdHVzXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGlmICh1cGRhdGVzLnJlamVjdGlvblJlYXNvbikge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IE9SREVSU19TSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUske3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW3VwZGF0ZXMucmVqZWN0aW9uUmVhc29uXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgICBpZiAodXBkYXRlcy5wcmVwYXJhdGlvblRpbWUpIHtcbiAgICAgICAgIGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBPUkRFUlNfU0hFRVRfSUQsXG4gICAgICAgICAgICByYW5nZTogYE9yZGVycyFMJHtyb3dUb1VwZGF0ZX1gLFxuICAgICAgICAgICAgdmFsdWVJbnB1dE9wdGlvbjogJ1VTRVJfRU5URVJFRCcsXG4gICAgICAgICAgICByZXF1ZXN0Qm9keToge1xuICAgICAgICAgICAgICAgIHZhbHVlczogW1t1cGRhdGVzLnByZXBhcmF0aW9uVGltZV1dXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAodXBkYXRlcy5pdGVtcykge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IE9SREVSU19TSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUcke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW0pTT04uc3RyaW5naWZ5KHVwZGF0ZXMuaXRlbXMpXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIFxuICAgIC8vIENsZWFyIGNhY2hlIGZvciBvcmRlcnMgc28gbmV4dCBmZXRjaCBnZXRzIGZyZXNoIGRhdGFcbiAgICBjYWNoZS5kZWxldGUoYCR7T1JERVJTX1NIRUVUX0lEfS1PcmRlcnMhQTI6TWApO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJpU0E4RnNCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/context/AuthContext.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "AuthContext": (()=>AuthContext),
    "AuthProvider": (()=>AuthProvider)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$055fdf__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/services/data:055fdf [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$2f3a33__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/services/data:2f3a33 [app-client] (ecmascript) <text/javascript>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    isAuthenticated: false,
    user: null,
    loading: true,
    login: async ()=>false,
    logout: ()=>{}
});
const AuthProvider = ({ children })=>{
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const handleAuth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[handleAuth]": async ()=>{
            try {
                const storedButcherId = localStorage.getItem('butcherId');
                if (storedButcherId) {
                    // To ensure the user data is fresh, we could re-fetch it here.
                    // For now, we'll trust the localStorage and fetch all butchers once to find the user.
                    const allButchers = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$2f3a33__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getButchers"])();
                    const foundUser = allButchers.find({
                        "AuthProvider.useCallback[handleAuth].foundUser": (b)=>b.id === storedButcherId
                    }["AuthProvider.useCallback[handleAuth].foundUser"]);
                    if (foundUser) {
                        setUser(foundUser);
                        if (pathname === '/') {
                            router.replace('/orders');
                        }
                    } else {
                        // Invalid ID in storage
                        localStorage.removeItem('butcherId');
                        setUser(null);
                        if (pathname !== '/') {
                            router.replace('/');
                        }
                    }
                } else {
                    // No stored ID
                    setUser(null);
                    if (pathname !== '/') {
                        router.replace('/');
                    }
                }
            } catch (error) {
                console.error("Auth check failed:", error);
                setUser(null);
                if (pathname !== '/') {
                    router.replace('/');
                }
            } finally{
                setLoading(false);
            }
        }
    }["AuthProvider.useCallback[handleAuth]"], [
        router,
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            handleAuth();
        }
    }["AuthProvider.useEffect"], [
        handleAuth
    ]);
    const login = async (username, pass)=>{
        try {
            const foundUser = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$055fdf__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["authenticateButcher"])(username, pass);
            if (foundUser) {
                localStorage.setItem('butcherId', foundUser.id);
                setUser(foundUser);
                router.push('/orders');
                return true;
            }
            return false;
        } catch (error) {
            console.error("Login failed:", error);
            return false;
        }
    };
    const logout = ()=>{
        localStorage.removeItem('butcherId');
        setUser(null);
        router.push('/');
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-screen items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"
            }, void 0, false, {
                fileName: "[project]/src/context/AuthContext.tsx",
                lineNumber: 100,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/context/AuthContext.tsx",
            lineNumber: 99,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            isAuthenticated: !!user,
            user,
            loading,
            login,
            logout
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AuthContext.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
};
_s(AuthProvider, "IGiPJQL+3bZo93f2A+NZweVvq7k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = AuthProvider;
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/providers/AppProviders.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "AppProviders": (()=>AppProviders)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
'use client';
;
;
;
function AppProviders({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        attribute: "class",
        defaultTheme: "system",
        enableSystem: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthProvider"], {
            children: children
        }, void 0, false, {
            fileName: "[project]/src/providers/AppProviders.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/providers/AppProviders.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = AppProviders;
var _c;
__turbopack_context__.k.register(_c, "AppProviders");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_23ce5b73._.js.map