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
"[project]/src/services/data:420dd3 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"600fad5bbfbf94c2f7bf8906537eba112c063b3595":"authenticateButcher"},"src/services/sheetService.ts",""] */ __turbopack_context__.s({
    "authenticateButcher": (()=>authenticateButcher)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var authenticateButcher = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("600fad5bbfbf94c2f7bf8906537eba112c063b3595", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "authenticateButcher"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2hlZXRTZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIElNUE9SVEFOVDogVGhpcyBmaWxlIHNob3VsZCBiZSB1c2VkIG9uIHRoZSBzZXJ2ZXItc2lkZSwgZm9yIGV4YW1wbGUgaW4gTmV4dC5qcyBBUEkgcm91dGVzIG9yIGBnZXRTZXJ2ZXJTaWRlUHJvcHNgLlxuLy8gSXQgdXNlcyBBcHBsaWNhdGlvbiBEZWZhdWx0IENyZWRlbnRpYWxzIGZvciBhdXRoZW50aWNhdGlvbiBhbmQgc2hvdWxkIG5vdCBiZSBleHBvc2VkIHRvIHRoZSBjbGllbnQuXG5cbid1c2Ugc2VydmVyJztcblxuaW1wb3J0IHsgZ29vZ2xlIH0gZnJvbSAnZ29vZ2xlYXBpcyc7XG5pbXBvcnQgdHlwZSB7IEJ1dGNoZXIsIE9yZGVyLCBNZW51SXRlbSwgTWVudUNhdGVnb3J5LCBPcmRlckl0ZW0gfSBmcm9tICdAL2xpYi90eXBlcyc7XG5pbXBvcnQgeyB6IH0gZnJvbSAnem9kJztcblxuLy8gWm9kIHNjaGVtYXMgZm9yIHZhbGlkYXRpb25cbmNvbnN0IE9yZGVySXRlbVNjaGVtYSA9IHoub2JqZWN0KHtcbiAgbmFtZTogei5zdHJpbmcoKSxcbiAgcXVhbnRpdHk6IHouc3RyaW5nKCksXG4gIGN1dFR5cGU6IHouc3RyaW5nKCksXG59KTtcblxuY29uc3QgT3JkZXJTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBidXRjaGVySWQ6IHouc3RyaW5nKCksXG4gIGJ1dGNoZXJOYW1lOiB6LnN0cmluZygpLm9wdGlvbmFsKCksXG4gIGl0ZW1zOiB6LmFycmF5KE9yZGVySXRlbVNjaGVtYSksXG4gIHN0YXR1czogei5lbnVtKFsnbmV3JywgJ2FjY2VwdGVkJywgJ3ByZXBhcmluZycsICdwcmVwYXJlZCcsICdyZWplY3RlZCcsICdyZWFkeSB0byBwaWNrdXAnXSksXG4gIHJlamVjdGlvblJlYXNvbjogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxuICBjcmVhdGVkQXQ6IHouZGF0ZSgpLFxuICBwcmVwYXJhdGlvblRpbWU6IHoubnVtYmVyKCkub3B0aW9uYWwoKSxcbiAgZmluYWxXZWlnaHQ6IHoubnVtYmVyKCkub3B0aW9uYWwoKSxcbiAgcHJlcGFyYXRpb25XZWlnaHQ6IHoubnVtYmVyKCkub3B0aW9uYWwoKSxcbn0pO1xuXG4vLyBIYXJkY29kZWQgYnV0Y2hlciBjcmVkZW50aWFsc1xuY29uc3QgYnV0Y2hlcnM6IE9taXQ8QnV0Y2hlciwgJ21lbnUnPltdID0gW1xuICAgIHsgaWQ6ICd1c2FqJywgbmFtZTogJ1VzYWogTWVhdCBIdWInLCB1c2VybmFtZTogJ3VzYWptZWF0aHViJywgcGFzc3dvcmRfYmNyeXB0OiAndXNhakAxMjMnIH0sXG4gICAgeyBpZDogJ2thaycsIG5hbWU6ICdLQUsgRmlzaCBIdWInLCB1c2VybmFtZTogJ2tha2Zpc2hodWInLCBwYXNzd29yZF9iY3J5cHQ6ICdrYWtAMTIzJyB9LFxuICAgIHsgaWQ6ICdrYS1zb25zJywgbmFtZTogJ0tBIFNvbnMgRmlzaCBIdWInLCB1c2VybmFtZTogJ2thc29uc2Zpc2hodWInLCBwYXNzd29yZF9iY3J5cHQ6ICdrYXNvbnNAMTIzJyB9LFxuICAgIHsgaWQ6ICdhbGlmJywgbmFtZTogJ0FsaWYgRmlzaCBIdWInLCB1c2VybmFtZTogJ2FsaWZmaXNoaHViJywgcGFzc3dvcmRfYmNyeXB0OiAnYWxpZkAxMjMnIH0sXG4gICAgeyBpZDogJ3BrZCcsIG5hbWU6ICdQS0QgU3RhbGwnLCB1c2VybmFtZTogJ3BrZHN0YWxsJywgcGFzc3dvcmRfYmNyeXB0OiAncGtkQDEyMycgfSxcbl07XG5cblxuY29uc3QgZ2V0QXV0aCA9ICgpID0+IHtcbiAgICByZXR1cm4gbmV3IGdvb2dsZS5hdXRoLkdvb2dsZUF1dGgoe1xuICAgICAgICBzY29wZXM6IFsnaHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vYXV0aC9zcHJlYWRzaGVldHMnXSxcbiAgICB9KTtcbn07XG5cbmNvbnN0IGdldFNoZWV0c0NsaWVudCA9ICgpID0+IHtcbiAgICBjb25zdCBhdXRoID0gZ2V0QXV0aCgpO1xuICAgIHJldHVybiBnb29nbGUuc2hlZXRzKHsgdmVyc2lvbjogJ3Y0JywgYXV0aCB9KTtcbn1cblxuY29uc3QgTUVOVV9TSEVFVF9JRCA9IHByb2Nlc3MuZW52Lk1FTlVfU0hFRVRfSUQ7XG5jb25zdCBPUkRFUlNfU0hFRVRfSUQgPSBwcm9jZXNzLmVudi5PUkRFUlNfU0hFRVRfSUQ7XG5cbi8vIEEgc2ltcGxlIGluLW1lbW9yeSBjYWNoZSB0byBhdm9pZCByZS1mZXRjaGluZyB0aGUgc2FtZSBkYXRhIHRvbyBvZnRlbi5cbmNvbnN0IGNhY2hlID0gbmV3IE1hcDxzdHJpbmcsIHsgZGF0YTogYW55LCB0aW1lc3RhbXA6IG51bWJlciB9PigpO1xuY29uc3QgQ0FDSEVfVFRMID0gNSAqIDEwMDA7IC8vIDUgc2Vjb25kc1xuXG5hc3luYyBmdW5jdGlvbiBnZXRTaGVldERhdGEoc2hlZXRJZDogc3RyaW5nIHwgdW5kZWZpbmVkLCByYW5nZTogc3RyaW5nKSB7XG4gICAgaWYgKCFzaGVldElkKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihgQSBHb29nbGUgU2hlZXQgSUQgaXMgbm90IHNldCBmb3IgcmFuZ2UgJHtyYW5nZX0uIFJldHVybmluZyBlbXB0eSBkYXRhLmApO1xuICAgICAgICByZXR1cm4gW107XG4gICAgfVxuICAgIGNvbnN0IGNhY2hlS2V5ID0gYCR7c2hlZXRJZH0tJHtyYW5nZX1gO1xuICAgIGNvbnN0IGNhY2hlZEVudHJ5ID0gY2FjaGUuZ2V0KGNhY2hlS2V5KTtcbiAgICBpZiAoY2FjaGVkRW50cnkgJiYgKERhdGUubm93KCkgLSBjYWNoZWRFbnRyeS50aW1lc3RhbXAgPCBDQUNIRV9UVEwpKSB7XG4gICAgICAgIHJldHVybiBjYWNoZWRFbnRyeS5kYXRhO1xuICAgIH1cblxuICAgIGNvbnN0IHNoZWV0cyA9IGdldFNoZWV0c0NsaWVudCgpO1xuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMuZ2V0KHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IHNoZWV0SWQsXG4gICAgICAgICAgICByYW5nZTogcmFuZ2UsXG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBkYXRhID0gcmVzcG9uc2UuZGF0YS52YWx1ZXM7XG4gICAgICAgIGNhY2hlLnNldChjYWNoZUtleSwgeyBkYXRhLCB0aW1lc3RhbXA6IERhdGUubm93KCkgfSk7XG4gICAgICAgIHJldHVybiBkYXRhO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoYEVycm9yIGZldGNoaW5nIHNoZWV0IGRhdGEgZm9yIHJhbmdlICR7cmFuZ2V9OmAsIGVycm9yKTtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBDb3VsZCBub3QgZmV0Y2ggZGF0YSBmcm9tIHNoZWV0IGZvciByYW5nZTogJHtyYW5nZX1gKTtcbiAgICB9XG59XG5cblxuLy8gLS0tIEJ1dGNoZXIgYW5kIEF1dGggRnVuY3Rpb25zIC0tLVxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEJ1dGNoZXJzKCk6IFByb21pc2U8T21pdDxCdXRjaGVyLCAncGFzc3dvcmRfYmNyeXB0JyB8ICdtZW51Jz5bXT4ge1xuICAgIHJldHVybiBidXRjaGVycy5tYXAoKHsgcGFzc3dvcmRfYmNyeXB0LCAuLi51c2VyIH0pID0+IHVzZXIpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYXV0aGVudGljYXRlQnV0Y2hlcih1c2VybmFtZTogc3RyaW5nLCBwYXNzOiBzdHJpbmcpOiBQcm9taXNlPEJ1dGNoZXIgfCBudWxsPiB7XG4gICAgY29uc3QgZm91bmRVc2VyID0gYnV0Y2hlcnMuZmluZChiID0+IGIudXNlcm5hbWUgPT09IHVzZXJuYW1lICYmIGIucGFzc3dvcmRfYmNyeXB0ID09PSBwYXNzKTtcbiAgICBpZiAoZm91bmRVc2VyKSB7XG4gICAgICAgIC8vIERvbid0IHNlbmQgcGFzc3dvcmQgdG8gY2xpZW50XG4gICAgICAgIGNvbnN0IHsgcGFzc3dvcmRfYmNyeXB0LCAuLi51c2VyIH0gPSBmb3VuZFVzZXI7XG4gICAgICAgIHJldHVybiB1c2VyIGFzIEJ1dGNoZXI7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xufVxuXG4vLyAtLS0gTWVudSBGdW5jdGlvbnMgLS0tXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRCdXRjaGVyTWVudShidXRjaGVySWQ6IHN0cmluZyk6IFByb21pc2U8TWVudUNhdGVnb3J5W10+IHtcbiAgICBjb25zdCByYW5nZSA9IGAnJHtidXRjaGVySWR9JyFBMjpHYDtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKE1FTlVfU0hFRVRfSUQsIHJhbmdlKTtcbiAgICBpZiAoIXJvd3MpIHJldHVybiBbXTtcblxuICAgIGNvbnN0IGl0ZW1zOiBNZW51SXRlbVtdID0gcm93cy5tYXAocm93ID0+IHtcbiAgICAgICAgY29uc3QgdW5pdCA9IChyb3dbNV0gfHwgJycpLnRvTG93ZXJDYXNlKCkgPT09ICdub3MnID8gJ25vcycgOiAnd2VpZ2h0JztcbiAgICAgICAgbGV0IG5vc0RldGFpbHM7XG4gICAgICAgIGlmICh1bml0ID09PSAnbm9zJyAmJiByb3dbNl0pIHtcbiAgICAgICAgICAgIGNvbnN0IFttaW4sIG1heF0gPSByb3dbNl0uc3BsaXQoJy0nKS5tYXAoTnVtYmVyKTtcbiAgICAgICAgICAgIG5vc0RldGFpbHMgPSB7XG4gICAgICAgICAgICAgICAgbWluV2VpZ2h0OiBpc05hTihtaW4pID8gMCA6IG1pbixcbiAgICAgICAgICAgICAgICBtYXhXZWlnaHQ6IGlzTmFOKG1heCkgPyAwIDogbWF4LFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgY29uc3Qgc2l6ZVN0cmluZyA9IChyb3dbMl0gfHwgJ2FsbCcpLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIGNvbnN0IHNpemU6IE1lbnVJdGVtWydzaXplJ10gPSBbJ3NtYWxsJywgJ21lZGl1bScsICdiaWcnLCAnYWxsJywgJy0nXS5pbmNsdWRlcyhzaXplU3RyaW5nKSA/IHNpemVTdHJpbmcgYXMgTWVudUl0ZW1bJ3NpemUnXSA6ICdhbGwnO1xuXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBuYW1lOiByb3dbMF0gfHwgJycsXG4gICAgICAgICAgICBjYXRlZ29yeTogcm93WzFdIHx8ICdVbmNhdGVnb3JpemVkJyxcbiAgICAgICAgICAgIHNpemU6IHNpemUsXG4gICAgICAgICAgICBwcmljZTogcGFyc2VGbG9hdChyb3dbNF0pIHx8IDAsIC8vIFNlbGxpbmcgUHJpY2VcbiAgICAgICAgICAgIHVuaXQ6IHVuaXQsXG4gICAgICAgICAgICBub3NEZXRhaWxzOiBub3NEZXRhaWxzLFxuICAgICAgICAgICAgYXZhaWxhYmxlOiB0cnVlLCAvLyBBdmFpbGFiaWxpdHkgaXMgbm93IG1hbmFnZWQgaW4tYXBwXG4gICAgICAgIH07XG4gICAgfSkuZmlsdGVyKGl0ZW0gPT4gaXRlbS5uYW1lKTsgLy8gRmlsdGVyIG91dCBlbXB0eSByb3dzXG4gICAgICBcbiAgICAvLyBHcm91cCBpdGVtcyBieSBjYXRlZ29yeVxuICAgIGNvbnN0IGNhdGVnb3JpZXM6IHsgW2tleTogc3RyaW5nXTogTWVudUl0ZW1bXSB9ID0ge307XG4gICAgaXRlbXMuZm9yRWFjaChpdGVtID0+IHtcbiAgICAgICAgaWYgKCFjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldKSB7XG4gICAgICAgICAgICBjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldID0gW107XG4gICAgICAgIH1cbiAgICAgICAgY2F0ZWdvcmllc1tpdGVtLmNhdGVnb3J5XS5wdXNoKGl0ZW0pO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKGNhdGVnb3JpZXMpLm1hcChjYXRlZ29yeU5hbWUgPT4gKHtcbiAgICAgICAgbmFtZTogY2F0ZWdvcnlOYW1lLFxuICAgICAgICBpdGVtczogY2F0ZWdvcmllc1tjYXRlZ29yeU5hbWVdLFxuICAgIH0pKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZUJ1dGNoZXJNZW51KGJ1dGNoZXJJZDogc3RyaW5nLCBtZW51OiBNZW51Q2F0ZWdvcnlbXSk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghTUVOVV9TSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJNRU5VX1NIRUVUX0lEIGlzIG5vdCBzZXQuIFNraXBwaW5nIG1lbnUgdXBkYXRlLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyBUaGlzIGlzIGEgcGxhY2Vob2xkZXIgZm9yIHRoZSBhY3R1YWwgdXBkYXRlIGxvZ2ljLlxuICAgIC8vIEluIGEgcmVhbCBpbXBsZW1lbnRhdGlvbiwgeW91IHdvdWxkIGNvbnN0cnVjdCB0aGUgcm93cyBhbmQgdXNlIHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZVxuICAgIGNvbnNvbGUubG9nKGBVcGRhdGluZyBtZW51IGZvciBidXRjaGVyICR7YnV0Y2hlcklkfSBpbiB0YWIgJyR7YnV0Y2hlcklkfScuYCk7XG4gICAgY29uc3QgZmxhdEl0ZW1zID0gbWVudS5mbGF0TWFwKGNhdCA9PiBjYXQuaXRlbXMubWFwKGl0ZW0gPT4gKHsuLi5pdGVtLCBjYXRlZ29yeTogY2F0Lm5hbWV9KSkpO1xuICAgIGNvbnNvbGUubG9nKFwiRGF0YSB0byBiZSB3cml0dGVuOlwiLCBKU09OLnN0cmluZ2lmeShmbGF0SXRlbXMsIG51bGwsIDIpKTtcbn1cblxuXG4vLyAtLS0gT3JkZXIgRnVuY3Rpb25zIC0tLVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0T3JkZXJzKGJ1dGNoZXJJZDogc3RyaW5nKTogUHJvbWlzZTxPcmRlcltdPiB7XG4gICAgY29uc3QgcmFuZ2UgPSBgJyR7YnV0Y2hlcklkfSchQTI6R2A7XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YShPUkRFUlNfU0hFRVRfSUQsIHJhbmdlKTtcbiAgICBpZiAoIXJvd3MgfHwgcm93cy5sZW5ndGggPT09IDApIHJldHVybiBbXTtcblxuICAgIHJldHVybiByb3dzLm1hcCgocm93LCBpbmRleCkgPT4ge1xuICAgICAgICBjb25zdCBvcmRlcklkID0gcm93WzBdO1xuICAgICAgICBpZiAoIW9yZGVySWQpIHJldHVybiBudWxsOyAvLyBTa2lwIHJvd3Mgd2l0aG91dCBhbiBvcmRlciBudW1iZXJcblxuICAgICAgICBjb25zdCBpdGVtTmFtZXMgPSAocm93WzFdIHx8ICcnKS5zcGxpdCgnLCcpLm1hcCgoczogc3RyaW5nKSA9PiBzLnRyaW0oKSk7XG4gICAgICAgIGNvbnN0IHF1YW50aXRpZXMgPSAocm93WzJdIHx8ICcnKS5zcGxpdCgnLCcpLm1hcCgoczogc3RyaW5nKSA9PiBzLnRyaW0oKSk7XG4gICAgICAgIGNvbnN0IGN1dFR5cGVzID0gKHJvd1szXSB8fCAnJykuc3BsaXQoJywnKS5tYXAoKHM6IHN0cmluZykgPT4gcy50cmltKCkpO1xuICAgICAgICBcbiAgICAgICAgY29uc3QgaXRlbXM6IE9yZGVySXRlbVtdID0gaXRlbU5hbWVzLm1hcCgobmFtZSwgaSkgPT4gKHtcbiAgICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgICBxdWFudGl0eTogcXVhbnRpdGllc1tpXSB8fCAnJyxcbiAgICAgICAgICAgIGN1dFR5cGU6IGN1dFR5cGVzW2ldIHx8ICcnLFxuICAgICAgICB9KSk7XG4gICAgICAgIFxuICAgICAgICBjb25zdCBzdGF0dXNTdHJpbmcgPSAocm93WzZdIHx8ICduZXcnKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgICBjb25zdCBzdGF0dXM6IE9yZGVyWydzdGF0dXMnXSA9IFsnbmV3JywgJ2FjY2VwdGVkJywgJ3ByZXBhcmluZycsICdwcmVwYXJlZCcsICdyZWplY3RlZCcsICdyZWFkeSB0byBwaWNrdXAnXS5pbmNsdWRlcyhzdGF0dXNTdHJpbmcpIFxuICAgICAgICAgICAgPyBzdGF0dXNTdHJpbmcgYXMgT3JkZXJbJ3N0YXR1cyddXG4gICAgICAgICAgICA6ICduZXcnO1xuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICByZXR1cm4gT3JkZXJTY2hlbWEucGFyc2Uoe1xuICAgICAgICAgICAgICAgIGlkOiBvcmRlcklkLFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJJZDogYnV0Y2hlcklkLFxuICAgICAgICAgICAgICAgIGl0ZW1zOiBpdGVtcyxcbiAgICAgICAgICAgICAgICBzdGF0dXM6IHN0YXR1cyxcbiAgICAgICAgICAgICAgICBwcmVwYXJhdGlvbldlaWdodDogcGFyc2VGbG9hdChyb3dbNF0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBmaW5hbFdlaWdodDogcGFyc2VGbG9hdChyb3dbNV0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBjcmVhdGVkQXQ6IG5ldyBEYXRlKCksIC8vIFVzaW5nIGZldGNoIHRpbWUgYXMgY3JlYXRpb24gdGltZVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXCJGYWlsZWQgdG8gcGFyc2Ugb3JkZXI6XCIsIHJvdywgZSk7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgIH0pLmZpbHRlcigob3JkZXIpOiBvcmRlciBpcyBPcmRlciA9PiBvcmRlciAhPT0gbnVsbCAmJiAob3JkZXIuc3RhdHVzID09PSAnbmV3JyB8fCBvcmRlci5zdGF0dXMgPT09ICdwcmVwYXJpbmcnIHx8IG9yZGVyLnN0YXR1cyA9PT0gJ2FjY2VwdGVkJyB8fCBvcmRlci5zdGF0dXMgPT09ICdyZWFkeSB0byBwaWNrdXAnKSk7XG59XG5cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZU9yZGVyKG9yZGVySWQ6IHN0cmluZywgdXBkYXRlczogUGFydGlhbDxPcmRlcj4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoIU9SREVSU19TSEVFVF9JRCB8fCAhdXBkYXRlcy5idXRjaGVySWQpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFwiT1JERVJTX1NIRUVUX0lEIG9yIEJ1dGNoZXJJRCBub3QgcHJvdmlkZWQuIENhbm5vdCB1cGRhdGUgb3JkZXIuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHsgYnV0Y2hlcklkIH0gPSB1cGRhdGVzO1xuICAgIGNvbnN0IHNoZWV0cyA9IGdldFNoZWV0c0NsaWVudCgpO1xuICAgIGNvbnN0IGZpbmRSYW5nZSA9IGAnJHtidXRjaGVySWR9JyFBMjpBYDsgLy8gRmluZCByb3cgYnkgT3JkZXIgTm8gKElEKSBpbiBjb2x1bW4gQVxuICAgIFxuICAgIGNvbnN0IHJvd3MgPSBhd2FpdCBnZXRTaGVldERhdGEoT1JERVJTX1NIRUVUX0lELCBmaW5kUmFuZ2UpO1xuICAgIGlmICghcm93cykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYENvdWxkIG5vdCByZWFkIG9yZGVycyBmcm9tIHRhYiAnJHtidXRjaGVySWR9Jy5gKTtcbiAgICB9XG4gICAgXG4gICAgY29uc3Qgcm93SW5kZXggPSByb3dzLmZpbmRJbmRleChyb3cgPT4gcm93WzBdID09PSBvcmRlcklkKTtcbiAgICBpZiAocm93SW5kZXggPT09IC0xKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3JkZXIgd2l0aCBJRCAke29yZGVySWR9IG5vdCBmb3VuZCBpbiB0YWIgJyR7YnV0Y2hlcklkfScuYCk7XG4gICAgfVxuXG4gICAgY29uc3Qgcm93VG9VcGRhdGUgPSByb3dJbmRleCArIDI7XG5cbiAgICBjb25zdCB2YWx1ZXNUb1VwZGF0ZTogKHN0cmluZyB8IG51bWJlciB8IHVuZGVmaW5lZClbXSA9IFtdO1xuICAgIGNvbnN0IHJhbmdlc1RvVXBkYXRlOiBzdHJpbmdbXSA9IFtdO1xuXG4gICAgaWYgKHVwZGF0ZXMucHJlcGFyYXRpb25XZWlnaHQpIHtcbiAgICAgICAgcmFuZ2VzVG9VcGRhdGUucHVzaChgJyR7YnV0Y2hlcklkfSchRSR7cm93VG9VcGRhdGV9YCk7XG4gICAgICAgIHZhbHVlc1RvVXBkYXRlLnB1c2godXBkYXRlcy5wcmVwYXJhdGlvbldlaWdodCk7XG4gICAgfVxuICAgIGlmICh1cGRhdGVzLmZpbmFsV2VpZ2h0KSB7XG4gICAgICAgIHJhbmdlc1RvVXBkYXRlLnB1c2goYCcke2J1dGNoZXJJZH0nIUYke3Jvd1RvVXBkYXRlfWApO1xuICAgICAgICB2YWx1ZXNUb1VwZGF0ZS5wdXNoKHVwZGF0ZXMuZmluYWxXZWlnaHQpO1xuICAgIH1cbiAgICBpZiAodXBkYXRlcy5zdGF0dXMpIHtcbiAgICAgICAgIHJhbmdlc1RvVXBkYXRlLnB1c2goYCcke2J1dGNoZXJJZH0nIUcke3Jvd1RvVXBkYXRlfWApO1xuICAgICAgICAgdmFsdWVzVG9VcGRhdGUucHVzaCh1cGRhdGVzLnN0YXR1cyk7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCByYW5nZXNUb1VwZGF0ZS5sZW5ndGg7IGkrKykge1xuICAgICAgICBhd2FpdCBzaGVldHMuc3ByZWFkc2hlZXRzLnZhbHVlcy51cGRhdGUoe1xuICAgICAgICAgICAgc3ByZWFkc2hlZXRJZDogT1JERVJTX1NIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IHJhbmdlc1RvVXBkYXRlW2ldLFxuICAgICAgICAgICAgdmFsdWVJbnB1dE9wdGlvbjogJ1VTRVJfRU5URVJFRCcsXG4gICAgICAgICAgICByZXF1ZXN0Qm9keTogeyB2YWx1ZXM6IFtbdmFsdWVzVG9VcGRhdGVbaV1dXSB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGNhY2hlLmRlbGV0ZShgJHtPUkRFUlNfU0hFRVRfSUR9LScke2J1dGNoZXJJZH0nIUEyOkdgKTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoieVNBeUZzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/services/data:d6763e [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"00d57f62e9edccaaec5e07146265653d350d7f7dd5":"getButchers"},"src/services/sheetService.ts",""] */ __turbopack_context__.s({
    "getButchers": (()=>getButchers)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getButchers = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("00d57f62e9edccaaec5e07146265653d350d7f7dd5", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getButchers"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2hlZXRTZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIElNUE9SVEFOVDogVGhpcyBmaWxlIHNob3VsZCBiZSB1c2VkIG9uIHRoZSBzZXJ2ZXItc2lkZSwgZm9yIGV4YW1wbGUgaW4gTmV4dC5qcyBBUEkgcm91dGVzIG9yIGBnZXRTZXJ2ZXJTaWRlUHJvcHNgLlxuLy8gSXQgdXNlcyBBcHBsaWNhdGlvbiBEZWZhdWx0IENyZWRlbnRpYWxzIGZvciBhdXRoZW50aWNhdGlvbiBhbmQgc2hvdWxkIG5vdCBiZSBleHBvc2VkIHRvIHRoZSBjbGllbnQuXG5cbid1c2Ugc2VydmVyJztcblxuaW1wb3J0IHsgZ29vZ2xlIH0gZnJvbSAnZ29vZ2xlYXBpcyc7XG5pbXBvcnQgdHlwZSB7IEJ1dGNoZXIsIE9yZGVyLCBNZW51SXRlbSwgTWVudUNhdGVnb3J5LCBPcmRlckl0ZW0gfSBmcm9tICdAL2xpYi90eXBlcyc7XG5pbXBvcnQgeyB6IH0gZnJvbSAnem9kJztcblxuLy8gWm9kIHNjaGVtYXMgZm9yIHZhbGlkYXRpb25cbmNvbnN0IE9yZGVySXRlbVNjaGVtYSA9IHoub2JqZWN0KHtcbiAgbmFtZTogei5zdHJpbmcoKSxcbiAgcXVhbnRpdHk6IHouc3RyaW5nKCksXG4gIGN1dFR5cGU6IHouc3RyaW5nKCksXG59KTtcblxuY29uc3QgT3JkZXJTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBidXRjaGVySWQ6IHouc3RyaW5nKCksXG4gIGJ1dGNoZXJOYW1lOiB6LnN0cmluZygpLm9wdGlvbmFsKCksXG4gIGl0ZW1zOiB6LmFycmF5KE9yZGVySXRlbVNjaGVtYSksXG4gIHN0YXR1czogei5lbnVtKFsnbmV3JywgJ2FjY2VwdGVkJywgJ3ByZXBhcmluZycsICdwcmVwYXJlZCcsICdyZWplY3RlZCcsICdyZWFkeSB0byBwaWNrdXAnXSksXG4gIHJlamVjdGlvblJlYXNvbjogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxuICBjcmVhdGVkQXQ6IHouZGF0ZSgpLFxuICBwcmVwYXJhdGlvblRpbWU6IHoubnVtYmVyKCkub3B0aW9uYWwoKSxcbiAgZmluYWxXZWlnaHQ6IHoubnVtYmVyKCkub3B0aW9uYWwoKSxcbiAgcHJlcGFyYXRpb25XZWlnaHQ6IHoubnVtYmVyKCkub3B0aW9uYWwoKSxcbn0pO1xuXG4vLyBIYXJkY29kZWQgYnV0Y2hlciBjcmVkZW50aWFsc1xuY29uc3QgYnV0Y2hlcnM6IE9taXQ8QnV0Y2hlciwgJ21lbnUnPltdID0gW1xuICAgIHsgaWQ6ICd1c2FqJywgbmFtZTogJ1VzYWogTWVhdCBIdWInLCB1c2VybmFtZTogJ3VzYWptZWF0aHViJywgcGFzc3dvcmRfYmNyeXB0OiAndXNhakAxMjMnIH0sXG4gICAgeyBpZDogJ2thaycsIG5hbWU6ICdLQUsgRmlzaCBIdWInLCB1c2VybmFtZTogJ2tha2Zpc2hodWInLCBwYXNzd29yZF9iY3J5cHQ6ICdrYWtAMTIzJyB9LFxuICAgIHsgaWQ6ICdrYS1zb25zJywgbmFtZTogJ0tBIFNvbnMgRmlzaCBIdWInLCB1c2VybmFtZTogJ2thc29uc2Zpc2hodWInLCBwYXNzd29yZF9iY3J5cHQ6ICdrYXNvbnNAMTIzJyB9LFxuICAgIHsgaWQ6ICdhbGlmJywgbmFtZTogJ0FsaWYgRmlzaCBIdWInLCB1c2VybmFtZTogJ2FsaWZmaXNoaHViJywgcGFzc3dvcmRfYmNyeXB0OiAnYWxpZkAxMjMnIH0sXG4gICAgeyBpZDogJ3BrZCcsIG5hbWU6ICdQS0QgU3RhbGwnLCB1c2VybmFtZTogJ3BrZHN0YWxsJywgcGFzc3dvcmRfYmNyeXB0OiAncGtkQDEyMycgfSxcbl07XG5cblxuY29uc3QgZ2V0QXV0aCA9ICgpID0+IHtcbiAgICByZXR1cm4gbmV3IGdvb2dsZS5hdXRoLkdvb2dsZUF1dGgoe1xuICAgICAgICBzY29wZXM6IFsnaHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vYXV0aC9zcHJlYWRzaGVldHMnXSxcbiAgICB9KTtcbn07XG5cbmNvbnN0IGdldFNoZWV0c0NsaWVudCA9ICgpID0+IHtcbiAgICBjb25zdCBhdXRoID0gZ2V0QXV0aCgpO1xuICAgIHJldHVybiBnb29nbGUuc2hlZXRzKHsgdmVyc2lvbjogJ3Y0JywgYXV0aCB9KTtcbn1cblxuY29uc3QgTUVOVV9TSEVFVF9JRCA9IHByb2Nlc3MuZW52Lk1FTlVfU0hFRVRfSUQ7XG5jb25zdCBPUkRFUlNfU0hFRVRfSUQgPSBwcm9jZXNzLmVudi5PUkRFUlNfU0hFRVRfSUQ7XG5cbi8vIEEgc2ltcGxlIGluLW1lbW9yeSBjYWNoZSB0byBhdm9pZCByZS1mZXRjaGluZyB0aGUgc2FtZSBkYXRhIHRvbyBvZnRlbi5cbmNvbnN0IGNhY2hlID0gbmV3IE1hcDxzdHJpbmcsIHsgZGF0YTogYW55LCB0aW1lc3RhbXA6IG51bWJlciB9PigpO1xuY29uc3QgQ0FDSEVfVFRMID0gNSAqIDEwMDA7IC8vIDUgc2Vjb25kc1xuXG5hc3luYyBmdW5jdGlvbiBnZXRTaGVldERhdGEoc2hlZXRJZDogc3RyaW5nIHwgdW5kZWZpbmVkLCByYW5nZTogc3RyaW5nKSB7XG4gICAgaWYgKCFzaGVldElkKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihgQSBHb29nbGUgU2hlZXQgSUQgaXMgbm90IHNldCBmb3IgcmFuZ2UgJHtyYW5nZX0uIFJldHVybmluZyBlbXB0eSBkYXRhLmApO1xuICAgICAgICByZXR1cm4gW107XG4gICAgfVxuICAgIGNvbnN0IGNhY2hlS2V5ID0gYCR7c2hlZXRJZH0tJHtyYW5nZX1gO1xuICAgIGNvbnN0IGNhY2hlZEVudHJ5ID0gY2FjaGUuZ2V0KGNhY2hlS2V5KTtcbiAgICBpZiAoY2FjaGVkRW50cnkgJiYgKERhdGUubm93KCkgLSBjYWNoZWRFbnRyeS50aW1lc3RhbXAgPCBDQUNIRV9UVEwpKSB7XG4gICAgICAgIHJldHVybiBjYWNoZWRFbnRyeS5kYXRhO1xuICAgIH1cblxuICAgIGNvbnN0IHNoZWV0cyA9IGdldFNoZWV0c0NsaWVudCgpO1xuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMuZ2V0KHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IHNoZWV0SWQsXG4gICAgICAgICAgICByYW5nZTogcmFuZ2UsXG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBkYXRhID0gcmVzcG9uc2UuZGF0YS52YWx1ZXM7XG4gICAgICAgIGNhY2hlLnNldChjYWNoZUtleSwgeyBkYXRhLCB0aW1lc3RhbXA6IERhdGUubm93KCkgfSk7XG4gICAgICAgIHJldHVybiBkYXRhO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoYEVycm9yIGZldGNoaW5nIHNoZWV0IGRhdGEgZm9yIHJhbmdlICR7cmFuZ2V9OmAsIGVycm9yKTtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBDb3VsZCBub3QgZmV0Y2ggZGF0YSBmcm9tIHNoZWV0IGZvciByYW5nZTogJHtyYW5nZX1gKTtcbiAgICB9XG59XG5cblxuLy8gLS0tIEJ1dGNoZXIgYW5kIEF1dGggRnVuY3Rpb25zIC0tLVxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEJ1dGNoZXJzKCk6IFByb21pc2U8T21pdDxCdXRjaGVyLCAncGFzc3dvcmRfYmNyeXB0JyB8ICdtZW51Jz5bXT4ge1xuICAgIHJldHVybiBidXRjaGVycy5tYXAoKHsgcGFzc3dvcmRfYmNyeXB0LCAuLi51c2VyIH0pID0+IHVzZXIpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYXV0aGVudGljYXRlQnV0Y2hlcih1c2VybmFtZTogc3RyaW5nLCBwYXNzOiBzdHJpbmcpOiBQcm9taXNlPEJ1dGNoZXIgfCBudWxsPiB7XG4gICAgY29uc3QgZm91bmRVc2VyID0gYnV0Y2hlcnMuZmluZChiID0+IGIudXNlcm5hbWUgPT09IHVzZXJuYW1lICYmIGIucGFzc3dvcmRfYmNyeXB0ID09PSBwYXNzKTtcbiAgICBpZiAoZm91bmRVc2VyKSB7XG4gICAgICAgIC8vIERvbid0IHNlbmQgcGFzc3dvcmQgdG8gY2xpZW50XG4gICAgICAgIGNvbnN0IHsgcGFzc3dvcmRfYmNyeXB0LCAuLi51c2VyIH0gPSBmb3VuZFVzZXI7XG4gICAgICAgIHJldHVybiB1c2VyIGFzIEJ1dGNoZXI7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xufVxuXG4vLyAtLS0gTWVudSBGdW5jdGlvbnMgLS0tXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRCdXRjaGVyTWVudShidXRjaGVySWQ6IHN0cmluZyk6IFByb21pc2U8TWVudUNhdGVnb3J5W10+IHtcbiAgICBjb25zdCByYW5nZSA9IGAnJHtidXRjaGVySWR9JyFBMjpHYDtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKE1FTlVfU0hFRVRfSUQsIHJhbmdlKTtcbiAgICBpZiAoIXJvd3MpIHJldHVybiBbXTtcblxuICAgIGNvbnN0IGl0ZW1zOiBNZW51SXRlbVtdID0gcm93cy5tYXAocm93ID0+IHtcbiAgICAgICAgY29uc3QgdW5pdCA9IChyb3dbNV0gfHwgJycpLnRvTG93ZXJDYXNlKCkgPT09ICdub3MnID8gJ25vcycgOiAnd2VpZ2h0JztcbiAgICAgICAgbGV0IG5vc0RldGFpbHM7XG4gICAgICAgIGlmICh1bml0ID09PSAnbm9zJyAmJiByb3dbNl0pIHtcbiAgICAgICAgICAgIGNvbnN0IFttaW4sIG1heF0gPSByb3dbNl0uc3BsaXQoJy0nKS5tYXAoTnVtYmVyKTtcbiAgICAgICAgICAgIG5vc0RldGFpbHMgPSB7XG4gICAgICAgICAgICAgICAgbWluV2VpZ2h0OiBpc05hTihtaW4pID8gMCA6IG1pbixcbiAgICAgICAgICAgICAgICBtYXhXZWlnaHQ6IGlzTmFOKG1heCkgPyAwIDogbWF4LFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgY29uc3Qgc2l6ZVN0cmluZyA9IChyb3dbMl0gfHwgJ2FsbCcpLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIGNvbnN0IHNpemU6IE1lbnVJdGVtWydzaXplJ10gPSBbJ3NtYWxsJywgJ21lZGl1bScsICdiaWcnLCAnYWxsJywgJy0nXS5pbmNsdWRlcyhzaXplU3RyaW5nKSA/IHNpemVTdHJpbmcgYXMgTWVudUl0ZW1bJ3NpemUnXSA6ICdhbGwnO1xuXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBuYW1lOiByb3dbMF0gfHwgJycsXG4gICAgICAgICAgICBjYXRlZ29yeTogcm93WzFdIHx8ICdVbmNhdGVnb3JpemVkJyxcbiAgICAgICAgICAgIHNpemU6IHNpemUsXG4gICAgICAgICAgICBwcmljZTogcGFyc2VGbG9hdChyb3dbNF0pIHx8IDAsIC8vIFNlbGxpbmcgUHJpY2VcbiAgICAgICAgICAgIHVuaXQ6IHVuaXQsXG4gICAgICAgICAgICBub3NEZXRhaWxzOiBub3NEZXRhaWxzLFxuICAgICAgICAgICAgYXZhaWxhYmxlOiB0cnVlLCAvLyBBdmFpbGFiaWxpdHkgaXMgbm93IG1hbmFnZWQgaW4tYXBwXG4gICAgICAgIH07XG4gICAgfSkuZmlsdGVyKGl0ZW0gPT4gaXRlbS5uYW1lKTsgLy8gRmlsdGVyIG91dCBlbXB0eSByb3dzXG4gICAgICBcbiAgICAvLyBHcm91cCBpdGVtcyBieSBjYXRlZ29yeVxuICAgIGNvbnN0IGNhdGVnb3JpZXM6IHsgW2tleTogc3RyaW5nXTogTWVudUl0ZW1bXSB9ID0ge307XG4gICAgaXRlbXMuZm9yRWFjaChpdGVtID0+IHtcbiAgICAgICAgaWYgKCFjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldKSB7XG4gICAgICAgICAgICBjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldID0gW107XG4gICAgICAgIH1cbiAgICAgICAgY2F0ZWdvcmllc1tpdGVtLmNhdGVnb3J5XS5wdXNoKGl0ZW0pO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKGNhdGVnb3JpZXMpLm1hcChjYXRlZ29yeU5hbWUgPT4gKHtcbiAgICAgICAgbmFtZTogY2F0ZWdvcnlOYW1lLFxuICAgICAgICBpdGVtczogY2F0ZWdvcmllc1tjYXRlZ29yeU5hbWVdLFxuICAgIH0pKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZUJ1dGNoZXJNZW51KGJ1dGNoZXJJZDogc3RyaW5nLCBtZW51OiBNZW51Q2F0ZWdvcnlbXSk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghTUVOVV9TSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJNRU5VX1NIRUVUX0lEIGlzIG5vdCBzZXQuIFNraXBwaW5nIG1lbnUgdXBkYXRlLlwiKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICAvLyBUaGlzIGlzIGEgcGxhY2Vob2xkZXIgZm9yIHRoZSBhY3R1YWwgdXBkYXRlIGxvZ2ljLlxuICAgIC8vIEluIGEgcmVhbCBpbXBsZW1lbnRhdGlvbiwgeW91IHdvdWxkIGNvbnN0cnVjdCB0aGUgcm93cyBhbmQgdXNlIHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZVxuICAgIGNvbnNvbGUubG9nKGBVcGRhdGluZyBtZW51IGZvciBidXRjaGVyICR7YnV0Y2hlcklkfSBpbiB0YWIgJyR7YnV0Y2hlcklkfScuYCk7XG4gICAgY29uc3QgZmxhdEl0ZW1zID0gbWVudS5mbGF0TWFwKGNhdCA9PiBjYXQuaXRlbXMubWFwKGl0ZW0gPT4gKHsuLi5pdGVtLCBjYXRlZ29yeTogY2F0Lm5hbWV9KSkpO1xuICAgIGNvbnNvbGUubG9nKFwiRGF0YSB0byBiZSB3cml0dGVuOlwiLCBKU09OLnN0cmluZ2lmeShmbGF0SXRlbXMsIG51bGwsIDIpKTtcbn1cblxuXG4vLyAtLS0gT3JkZXIgRnVuY3Rpb25zIC0tLVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0T3JkZXJzKGJ1dGNoZXJJZDogc3RyaW5nKTogUHJvbWlzZTxPcmRlcltdPiB7XG4gICAgY29uc3QgcmFuZ2UgPSBgJyR7YnV0Y2hlcklkfSchQTI6R2A7XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YShPUkRFUlNfU0hFRVRfSUQsIHJhbmdlKTtcbiAgICBpZiAoIXJvd3MgfHwgcm93cy5sZW5ndGggPT09IDApIHJldHVybiBbXTtcblxuICAgIHJldHVybiByb3dzLm1hcCgocm93LCBpbmRleCkgPT4ge1xuICAgICAgICBjb25zdCBvcmRlcklkID0gcm93WzBdO1xuICAgICAgICBpZiAoIW9yZGVySWQpIHJldHVybiBudWxsOyAvLyBTa2lwIHJvd3Mgd2l0aG91dCBhbiBvcmRlciBudW1iZXJcblxuICAgICAgICBjb25zdCBpdGVtTmFtZXMgPSAocm93WzFdIHx8ICcnKS5zcGxpdCgnLCcpLm1hcCgoczogc3RyaW5nKSA9PiBzLnRyaW0oKSk7XG4gICAgICAgIGNvbnN0IHF1YW50aXRpZXMgPSAocm93WzJdIHx8ICcnKS5zcGxpdCgnLCcpLm1hcCgoczogc3RyaW5nKSA9PiBzLnRyaW0oKSk7XG4gICAgICAgIGNvbnN0IGN1dFR5cGVzID0gKHJvd1szXSB8fCAnJykuc3BsaXQoJywnKS5tYXAoKHM6IHN0cmluZykgPT4gcy50cmltKCkpO1xuICAgICAgICBcbiAgICAgICAgY29uc3QgaXRlbXM6IE9yZGVySXRlbVtdID0gaXRlbU5hbWVzLm1hcCgobmFtZSwgaSkgPT4gKHtcbiAgICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgICBxdWFudGl0eTogcXVhbnRpdGllc1tpXSB8fCAnJyxcbiAgICAgICAgICAgIGN1dFR5cGU6IGN1dFR5cGVzW2ldIHx8ICcnLFxuICAgICAgICB9KSk7XG4gICAgICAgIFxuICAgICAgICBjb25zdCBzdGF0dXNTdHJpbmcgPSAocm93WzZdIHx8ICduZXcnKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgICBjb25zdCBzdGF0dXM6IE9yZGVyWydzdGF0dXMnXSA9IFsnbmV3JywgJ2FjY2VwdGVkJywgJ3ByZXBhcmluZycsICdwcmVwYXJlZCcsICdyZWplY3RlZCcsICdyZWFkeSB0byBwaWNrdXAnXS5pbmNsdWRlcyhzdGF0dXNTdHJpbmcpIFxuICAgICAgICAgICAgPyBzdGF0dXNTdHJpbmcgYXMgT3JkZXJbJ3N0YXR1cyddXG4gICAgICAgICAgICA6ICduZXcnO1xuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICByZXR1cm4gT3JkZXJTY2hlbWEucGFyc2Uoe1xuICAgICAgICAgICAgICAgIGlkOiBvcmRlcklkLFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJJZDogYnV0Y2hlcklkLFxuICAgICAgICAgICAgICAgIGl0ZW1zOiBpdGVtcyxcbiAgICAgICAgICAgICAgICBzdGF0dXM6IHN0YXR1cyxcbiAgICAgICAgICAgICAgICBwcmVwYXJhdGlvbldlaWdodDogcGFyc2VGbG9hdChyb3dbNF0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBmaW5hbFdlaWdodDogcGFyc2VGbG9hdChyb3dbNV0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBjcmVhdGVkQXQ6IG5ldyBEYXRlKCksIC8vIFVzaW5nIGZldGNoIHRpbWUgYXMgY3JlYXRpb24gdGltZVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXCJGYWlsZWQgdG8gcGFyc2Ugb3JkZXI6XCIsIHJvdywgZSk7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuICAgIH0pLmZpbHRlcigob3JkZXIpOiBvcmRlciBpcyBPcmRlciA9PiBvcmRlciAhPT0gbnVsbCAmJiAob3JkZXIuc3RhdHVzID09PSAnbmV3JyB8fCBvcmRlci5zdGF0dXMgPT09ICdwcmVwYXJpbmcnIHx8IG9yZGVyLnN0YXR1cyA9PT0gJ2FjY2VwdGVkJyB8fCBvcmRlci5zdGF0dXMgPT09ICdyZWFkeSB0byBwaWNrdXAnKSk7XG59XG5cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZU9yZGVyKG9yZGVySWQ6IHN0cmluZywgdXBkYXRlczogUGFydGlhbDxPcmRlcj4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoIU9SREVSU19TSEVFVF9JRCB8fCAhdXBkYXRlcy5idXRjaGVySWQpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFwiT1JERVJTX1NIRUVUX0lEIG9yIEJ1dGNoZXJJRCBub3QgcHJvdmlkZWQuIENhbm5vdCB1cGRhdGUgb3JkZXIuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHsgYnV0Y2hlcklkIH0gPSB1cGRhdGVzO1xuICAgIGNvbnN0IHNoZWV0cyA9IGdldFNoZWV0c0NsaWVudCgpO1xuICAgIGNvbnN0IGZpbmRSYW5nZSA9IGAnJHtidXRjaGVySWR9JyFBMjpBYDsgLy8gRmluZCByb3cgYnkgT3JkZXIgTm8gKElEKSBpbiBjb2x1bW4gQVxuICAgIFxuICAgIGNvbnN0IHJvd3MgPSBhd2FpdCBnZXRTaGVldERhdGEoT1JERVJTX1NIRUVUX0lELCBmaW5kUmFuZ2UpO1xuICAgIGlmICghcm93cykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYENvdWxkIG5vdCByZWFkIG9yZGVycyBmcm9tIHRhYiAnJHtidXRjaGVySWR9Jy5gKTtcbiAgICB9XG4gICAgXG4gICAgY29uc3Qgcm93SW5kZXggPSByb3dzLmZpbmRJbmRleChyb3cgPT4gcm93WzBdID09PSBvcmRlcklkKTtcbiAgICBpZiAocm93SW5kZXggPT09IC0xKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgT3JkZXIgd2l0aCBJRCAke29yZGVySWR9IG5vdCBmb3VuZCBpbiB0YWIgJyR7YnV0Y2hlcklkfScuYCk7XG4gICAgfVxuXG4gICAgY29uc3Qgcm93VG9VcGRhdGUgPSByb3dJbmRleCArIDI7XG5cbiAgICBjb25zdCB2YWx1ZXNUb1VwZGF0ZTogKHN0cmluZyB8IG51bWJlciB8IHVuZGVmaW5lZClbXSA9IFtdO1xuICAgIGNvbnN0IHJhbmdlc1RvVXBkYXRlOiBzdHJpbmdbXSA9IFtdO1xuXG4gICAgaWYgKHVwZGF0ZXMucHJlcGFyYXRpb25XZWlnaHQpIHtcbiAgICAgICAgcmFuZ2VzVG9VcGRhdGUucHVzaChgJyR7YnV0Y2hlcklkfSchRSR7cm93VG9VcGRhdGV9YCk7XG4gICAgICAgIHZhbHVlc1RvVXBkYXRlLnB1c2godXBkYXRlcy5wcmVwYXJhdGlvbldlaWdodCk7XG4gICAgfVxuICAgIGlmICh1cGRhdGVzLmZpbmFsV2VpZ2h0KSB7XG4gICAgICAgIHJhbmdlc1RvVXBkYXRlLnB1c2goYCcke2J1dGNoZXJJZH0nIUYke3Jvd1RvVXBkYXRlfWApO1xuICAgICAgICB2YWx1ZXNUb1VwZGF0ZS5wdXNoKHVwZGF0ZXMuZmluYWxXZWlnaHQpO1xuICAgIH1cbiAgICBpZiAodXBkYXRlcy5zdGF0dXMpIHtcbiAgICAgICAgIHJhbmdlc1RvVXBkYXRlLnB1c2goYCcke2J1dGNoZXJJZH0nIUcke3Jvd1RvVXBkYXRlfWApO1xuICAgICAgICAgdmFsdWVzVG9VcGRhdGUucHVzaCh1cGRhdGVzLnN0YXR1cyk7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCByYW5nZXNUb1VwZGF0ZS5sZW5ndGg7IGkrKykge1xuICAgICAgICBhd2FpdCBzaGVldHMuc3ByZWFkc2hlZXRzLnZhbHVlcy51cGRhdGUoe1xuICAgICAgICAgICAgc3ByZWFkc2hlZXRJZDogT1JERVJTX1NIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IHJhbmdlc1RvVXBkYXRlW2ldLFxuICAgICAgICAgICAgdmFsdWVJbnB1dE9wdGlvbjogJ1VTRVJfRU5URVJFRCcsXG4gICAgICAgICAgICByZXF1ZXN0Qm9keTogeyB2YWx1ZXM6IFtbdmFsdWVzVG9VcGRhdGVbaV1dXSB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGNhY2hlLmRlbGV0ZShgJHtPUkRFUlNfU0hFRVRfSUR9LScke2J1dGNoZXJJZH0nIUEyOkdgKTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiaVNBcUZzQiJ9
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$420dd3__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/services/data:420dd3 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$d6763e__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/services/data:d6763e [app-client] (ecmascript) <text/javascript>");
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
                    const allButchers = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$d6763e__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getButchers"])();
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
            const foundUser = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$420dd3__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["authenticateButcher"])(username, pass);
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

//# sourceMappingURL=src_a3bf614e._.js.map