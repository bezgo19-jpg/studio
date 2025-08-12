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
"[project]/src/services/data:026d5d [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"600fad5bbfbf94c2f7bf8906537eba112c063b3595":"authenticateButcher"},"src/services/sheetService.ts",""] */ __turbopack_context__.s({
    "authenticateButcher": (()=>authenticateButcher)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var authenticateButcher = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("600fad5bbfbf94c2f7bf8906537eba112c063b3595", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "authenticateButcher"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2hlZXRTZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIElNUE9SVEFOVDogVGhpcyBmaWxlIHNob3VsZCBiZSB1c2VkIG9uIHRoZSBzZXJ2ZXItc2lkZSwgZm9yIGV4YW1wbGUgaW4gTmV4dC5qcyBBUEkgcm91dGVzIG9yIGBnZXRTZXJ2ZXJTaWRlUHJvcHNgLlxuLy8gSXQgdXNlcyBBcHBsaWNhdGlvbiBEZWZhdWx0IENyZWRlbnRpYWxzIGZvciBhdXRoZW50aWNhdGlvbiBhbmQgc2hvdWxkIG5vdCBiZSBleHBvc2VkIHRvIHRoZSBjbGllbnQuXG5cbid1c2Ugc2VydmVyJztcblxuaW1wb3J0IHsgZ29vZ2xlIH0gZnJvbSAnZ29vZ2xlYXBpcyc7XG5pbXBvcnQgdHlwZSB7IEJ1dGNoZXIsIE9yZGVyLCBNZW51SXRlbSwgTWVudUNhdGVnb3J5IH0gZnJvbSAnQC9saWIvdHlwZXMnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5cbi8vIFpvZCBzY2hlbWFzIGZvciB2YWxpZGF0aW9uXG5jb25zdCBPcmRlckl0ZW1TY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBuYW1lOiB6LnN0cmluZygpLFxuICBxdWFudGl0eTogei5zdHJpbmcoKSxcbiAgY3V0VHlwZTogei5zdHJpbmcoKSxcbiAgcHJpY2U6IHoubnVtYmVyKCksXG4gIHByZXBhcmF0aW9uV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG4gIGZpbmFsV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuY29uc3QgT3JkZXJTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBjdXN0b21lcjogei5vYmplY3Qoe1xuICAgIG5hbWU6IHouc3RyaW5nKCksXG4gICAgcGhvbmU6IHouc3RyaW5nKCksXG4gICAgYWRkcmVzczogei5zdHJpbmcoKSxcbiAgICBtYXBMaW5rOiB6LnN0cmluZygpLFxuICB9KSxcbiAgYnV0Y2hlcklkOiB6LnN0cmluZygpLFxuICBidXRjaGVyTmFtZTogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxuICBpdGVtczogei5hcnJheShPcmRlckl0ZW1TY2hlbWEpLFxuICB0b3RhbFByaWNlOiB6Lm51bWJlcigpLFxuICBzdGF0dXM6IHouZW51bShbJ25ldycsICdhY2NlcHRlZCcsICdwcmVwYXJpbmcnLCAncHJlcGFyZWQnLCAncmVqZWN0ZWQnLCAncmVhZHkgdG8gcGlja3VwJ10pLFxuICByZWplY3Rpb25SZWFzb246IHouc3RyaW5nKCkub3B0aW9uYWwoKSxcbiAgY3JlYXRlZEF0OiB6LmRhdGUoKSxcbiAgcHJlcGFyYXRpb25UaW1lOiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuY29uc3QgQnV0Y2hlclNjaGVtYSA9IHoub2JqZWN0KHtcbiAgaWQ6IHouc3RyaW5nKCksXG4gIG5hbWU6IHouc3RyaW5nKCksXG4gIHVzZXJuYW1lOiB6LnN0cmluZygpLFxuICBwYXNzd29yZDogei5zdHJpbmcoKSwgLy8gV2UnbGwgZmV0Y2ggdGhlIHBhc3N3b3JkIGZvciBjb21wYXJpc29uXG4gIG1lbnU6IHouYXJyYXkoei5hbnkoKSksIC8vIE1lbnUgaXMgaGFuZGxlZCBzZXBhcmF0ZWx5XG59KTtcblxuXG5jb25zdCBnZXRBdXRoID0gKCkgPT4ge1xuICAgIHJldHVybiBuZXcgZ29vZ2xlLmF1dGguR29vZ2xlQXV0aCh7XG4gICAgICAgIC8vIFNjb3BlcyBjYW4gYmUgc3BlY2lmaWVkIGVpdGhlciBoZXJlIG9yIHByb3ZpZGVkIHRvIHRoZSBjbGllbnQgaW5zdGFuY2UuXG4gICAgICAgIHNjb3BlczogWydodHRwczovL3d3dy5nb29nbGVhcGlzLmNvbS9hdXRoL3NwcmVhZHNoZWV0cyddLFxuICAgIH0pO1xufTtcblxuY29uc3QgZ2V0U2hlZXRzQ2xpZW50ID0gKCkgPT4ge1xuICAgIGNvbnN0IGF1dGggPSBnZXRBdXRoKCk7XG4gICAgcmV0dXJuIGdvb2dsZS5zaGVldHMoeyB2ZXJzaW9uOiAndjQnLCBhdXRoIH0pO1xufVxuXG5jb25zdCBTSEVFVF9JRCA9IHByb2Nlc3MuZW52LkdPT0dMRV9TSEVFVF9JRDtcblxuLy8gQSBzaW1wbGUgaW4tbWVtb3J5IGNhY2hlIHRvIGF2b2lkIHJlLWZldGNoaW5nIHRoZSBzYW1lIGRhdGEgdG9vIG9mdGVuLlxuY29uc3QgY2FjaGUgPSBuZXcgTWFwPHN0cmluZywgeyBkYXRhOiBhbnksIHRpbWVzdGFtcDogbnVtYmVyIH0+KCk7XG5jb25zdCBDQUNIRV9UVEwgPSA1ICogMTAwMDsgLy8gNSBzZWNvbmRzXG5cbmFzeW5jIGZ1bmN0aW9uIGdldFNoZWV0RGF0YShyYW5nZTogc3RyaW5nKSB7XG4gICAgaWYgKCFTSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJHT09HTEVfU0hFRVRfSUQgaXMgbm90IHNldC4gUmV0dXJuaW5nIGVtcHR5IGRhdGEuXCIpO1xuICAgICAgICByZXR1cm4gW107XG4gICAgfVxuICAgIGNvbnN0IGNhY2hlZEVudHJ5ID0gY2FjaGUuZ2V0KHJhbmdlKTtcbiAgICBpZiAoY2FjaGVkRW50cnkgJiYgKERhdGUubm93KCkgLSBjYWNoZWRFbnRyeS50aW1lc3RhbXAgPCBDQUNIRV9UVEwpKSB7XG4gICAgICAgIHJldHVybiBjYWNoZWRFbnRyeS5kYXRhO1xuICAgIH1cblxuICAgIGNvbnN0IHNoZWV0cyA9IGdldFNoZWV0c0NsaWVudCgpO1xuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMuZ2V0KHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IFNIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IHJhbmdlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgZGF0YSA9IHJlc3BvbnNlLmRhdGEudmFsdWVzO1xuICAgICAgICBjYWNoZS5zZXQocmFuZ2UsIHsgZGF0YSwgdGltZXN0YW1wOiBEYXRlLm5vdygpIH0pO1xuICAgICAgICByZXR1cm4gZGF0YTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBjb25zb2xlLmVycm9yKGBFcnJvciBmZXRjaGluZyBzaGVldCBkYXRhIGZvciByYW5nZSAke3JhbmdlfTpgLCBlcnJvcik7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgQ291bGQgbm90IGZldGNoIGRhdGEgZnJvbSBzaGVldCBmb3IgcmFuZ2U6ICR7cmFuZ2V9YCk7XG4gICAgfVxufVxuXG5cbi8vIC0tLSBCdXRjaGVyIGFuZCBBdXRoIEZ1bmN0aW9ucyAtLS1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEJ1dGNoZXJzKCk6IFByb21pc2U8T21pdDxCdXRjaGVyLCAncGFzc3dvcmRfYmNyeXB0JyB8ICdtZW51Jz5bXT4ge1xuICAgIGlmICghU0hFRVRfSUQpIHJldHVybiBbXTtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKCdCdXRjaGVycyFBMjpEJyk7XG4gICAgaWYgKCFyb3dzKSByZXR1cm4gW107XG5cbiAgICByZXR1cm4gcm93cy5tYXAocm93ID0+ICh7XG4gICAgICAgIGlkOiByb3dbMF0sXG4gICAgICAgIG5hbWU6IHJvd1sxXSxcbiAgICAgICAgdXNlcm5hbWU6IHJvd1syXSxcbiAgICAgICAgcGFzc3dvcmQ6IHJvd1szXSAvLyBUaGlzIGlzIHBhc3N3b3JkX2JjcnlwdCBpbiB0eXBlLCBidXQgcGxhaW4gaGVyZVxuICAgIH0pKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGF1dGhlbnRpY2F0ZUJ1dGNoZXIodXNlcm5hbWU6IHN0cmluZywgcGFzczogc3RyaW5nKTogUHJvbWlzZTxCdXRjaGVyIHwgbnVsbD4ge1xuICAgIGNvbnN0IGJ1dGNoZXJzID0gYXdhaXQgZ2V0QnV0Y2hlcnMoKTtcbiAgICBjb25zdCBmb3VuZFVzZXIgPSBidXRjaGVycy5maW5kKGIgPT4gYi51c2VybmFtZSA9PT0gdXNlcm5hbWUgJiYgYi5wYXNzd29yZCA9PT0gcGFzcyk7XG4gICAgaWYgKGZvdW5kVXNlcikge1xuICAgICAgICAvLyBEb24ndCBzZW5kIHBhc3N3b3JkIHRvIGNsaWVudFxuICAgICAgICBjb25zdCB7IHBhc3N3b3JkLCAuLi51c2VyIH0gPSBmb3VuZFVzZXI7XG4gICAgICAgIHJldHVybiB1c2VyIGFzIEJ1dGNoZXI7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xufVxuXG4vLyAtLS0gTWVudSBGdW5jdGlvbnMgLS0tXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRCdXRjaGVyTWVudShidXRjaGVySWQ6IHN0cmluZyk6IFByb21pc2U8TWVudUNhdGVnb3J5W10+IHtcbiAgICBpZiAoIVNIRUVUX0lEKSByZXR1cm4gW107XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YSgnTWVudUl0ZW1zIUEyOkknKTsgLy8gQXNzdW1pbmcgTWVudUl0ZW1zIHNoZWV0IGV4aXN0c1xuICAgIGlmICghcm93cykgcmV0dXJuIFtdO1xuXG4gICAgY29uc3QgaXRlbXM6IE1lbnVJdGVtW10gPSByb3dzXG4gICAgICAuZmlsdGVyKHJvdyA9PiByb3dbMF0gPT09IGJ1dGNoZXJJZCkgLy8gRmlsdGVyIGJ5IGJ1dGNoZXJJZFxuICAgICAgLm1hcChyb3cgPT4gKHtcbiAgICAgICAgbmFtZTogcm93WzJdLFxuICAgICAgICBtYWxheWFsYW06IHJvd1szXSB8fCAnJyxcbiAgICAgICAgbWFuZ2xpc2g6IHJvd1s0XSB8fCAnJyxcbiAgICAgICAgY2F0ZWdvcnk6IHJvd1sxXSxcbiAgICAgICAgcHJpY2U6IHBhcnNlRmxvYXQocm93WzVdKSB8fCAwLFxuICAgICAgICBhdmFpbGFibGU6IHJvd1s2XSA9PT0gJ1RSVUUnLFxuICAgICAgICB1bml0OiByb3dbN10gPT09ICdub3MnID8gJ25vcycgOiAnd2VpZ2h0JyxcbiAgICAgICAgc2l6ZTogWydzbWFsbCcsICdtZWRpdW0nLCAnYmlnJywgJ2FsbCddLmluY2x1ZGVzKHJvd1s4XSkgPyByb3dbOF0gOiAnYWxsJyxcbiAgICAgICAgbm9zRGV0YWlsczogcm93WzddID09PSAnbm9zJyA/IHsgbWluV2VpZ2h0OiBwYXJzZUZsb2F0KHJvd1s5XSkgfHwgMCwgbWF4V2VpZ2h0OiBwYXJzZUZsb2F0KHJvd1sxMF0pIHx8IDAgfSA6IHVuZGVmaW5lZCxcbiAgICAgIH0pKTtcbiAgICAgIFxuICAgIC8vIEdyb3VwIGl0ZW1zIGJ5IGNhdGVnb3J5XG4gICAgY29uc3QgY2F0ZWdvcmllczogeyBba2V5OiBzdHJpbmddOiBNZW51SXRlbVtdIH0gPSB7fTtcbiAgICBpdGVtcy5mb3JFYWNoKGl0ZW0gPT4ge1xuICAgICAgICBpZiAoIWNhdGVnb3JpZXNbaXRlbS5jYXRlZ29yeV0pIHtcbiAgICAgICAgICAgIGNhdGVnb3JpZXNbaXRlbS5jYXRlZ29yeV0gPSBbXTtcbiAgICAgICAgfVxuICAgICAgICBjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldLnB1c2goaXRlbSk7XG4gICAgfSk7XG5cbiAgICByZXR1cm4gT2JqZWN0LmtleXMoY2F0ZWdvcmllcykubWFwKGNhdGVnb3J5TmFtZSA9PiAoe1xuICAgICAgICBuYW1lOiBjYXRlZ29yeU5hbWUsXG4gICAgICAgIGl0ZW1zOiBjYXRlZ29yaWVzW2NhdGVnb3J5TmFtZV0sXG4gICAgfSkpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlQnV0Y2hlck1lbnUoYnV0Y2hlcklkOiBzdHJpbmcsIG1lbnU6IE1lbnVDYXRlZ29yeVtdKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKCFTSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJHT09HTEVfU0hFRVRfSUQgaXMgbm90IHNldC4gU2tpcHBpbmcgbWVudSB1cGRhdGUuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIC8vIFRoaXMgaXMgYSBjb21wbGV4IG9wZXJhdGlvbi4gQSBzaW1wbGlmaWVkIGFwcHJvYWNoOlxuICAgIC8vIDEuIFJlYWQgYWxsIG1lbnUgaXRlbXMuXG4gICAgLy8gMi4gRmlsdGVyIG91dCBpdGVtcyBmb3IgdGhlIGN1cnJlbnQgYnV0Y2hlci5cbiAgICAvLyAzLiBBcHBlbmQgdGhlIHVwZGF0ZWQgaXRlbXMuXG4gICAgLy8gNC4gQ2xlYXIgdGhlIHNoZWV0IHJhbmdlIGZvciB0aGF0IGJ1dGNoZXIgYW5kIHdyaXRlIHRoZSBuZXcgZGF0YS5cbiAgICAvLyBGb3IgdGhpcyBleGFtcGxlLCB3ZSdsbCBqdXN0IGxvZyB0aGUgYWN0aW9uLiBBIGZ1bGwgaW1wbGVtZW50YXRpb24gd291bGQgYmUgbXVjaCBtb3JlIGludm9sdmVkLlxuICAgIGNvbnNvbGUubG9nKGBVcGRhdGluZyBtZW51IGZvciBidXRjaGVyICR7YnV0Y2hlcklkfSBpbiBHb29nbGUgU2hlZXRzLmApO1xuICAgIGNvbnNvbGUubG9nKEpTT04uc3RyaW5naWZ5KG1lbnUsIG51bGwsIDIpKTtcbiAgICAvLyBJbiBhIHJlYWwgaW1wbGVtZW50YXRpb24sIHlvdSB3b3VsZCB1c2Ugc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlIG9yIC5iYXRjaFVwZGF0ZVxufVxuXG5cbi8vIC0tLSBPcmRlciBGdW5jdGlvbnMgLS0tXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRPcmRlcnMoYnV0Y2hlcklkOiBzdHJpbmcpOiBQcm9taXNlPE9yZGVyW10+IHtcbiAgICBpZiAoIVNIRUVUX0lEKSByZXR1cm4gW107XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YSgnT3JkZXJzIUEyOk0nKTsgLy8gQXNzdW1pbmcgT3JkZXJzIHNoZWV0IGV4aXN0c1xuICAgIGlmICghcm93cykgcmV0dXJuIFtdO1xuXG4gICAgcmV0dXJuIHJvd3NcbiAgICAgICAgLmZpbHRlcihyb3cgPT4gcm93WzRdID09PSBidXRjaGVySWQpIC8vIEZpbHRlciBieSBCdXRjaGVyIElEXG4gICAgICAgIC5tYXAocm93ID0+IHtcbiAgICAgICAgICAgIGxldCBpdGVtcyA9IFtdO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAvLyBBc3N1bWluZyBpdGVtcyBhcmUgc3RvcmVkIGFzIGEgSlNPTiBzdHJpbmcgaW4gYSBzaW5nbGUgY2VsbFxuICAgICAgICAgICAgICAgIGl0ZW1zID0gSlNPTi5wYXJzZShyb3dbNl0pOyBcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIEhhbmRsZSBjYXNlcyB3aGVyZSBpdCBtaWdodCBub3QgYmUgdmFsaWQgSlNPTlxuICAgICAgICAgICAgICAgIGl0ZW1zID0gW3tpZDogJ3BhcnNlLWVycicsIG5hbWU6ICdJbnZhbGlkIEl0ZW0gRGF0YScsIHF1YW50aXR5OiAnTi9BJywgY3V0VHlwZTogJ04vQScsIHByaWNlOiAwfV07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHJldHVybiBPcmRlclNjaGVtYS5wYXJzZSh7XG4gICAgICAgICAgICAgICAgaWQ6IHJvd1swXSxcbiAgICAgICAgICAgICAgICBjdXN0b21lcjoge1xuICAgICAgICAgICAgICAgICAgICBuYW1lOiByb3dbMV0sXG4gICAgICAgICAgICAgICAgICAgIHBob25lOiByb3dbMl0sXG4gICAgICAgICAgICAgICAgICAgIGFkZHJlc3M6IHJvd1szXSxcbiAgICAgICAgICAgICAgICAgICAgbWFwTGluazogJ2h0dHBzOi8vbWFwcy5nb29nbGUuY29tJywgLy8gUGxhY2Vob2xkZXJcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJJZDogcm93WzRdLFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJOYW1lOiByb3dbNV0gfHwgJycsXG4gICAgICAgICAgICAgICAgaXRlbXM6IGl0ZW1zLFxuICAgICAgICAgICAgICAgIHRvdGFsUHJpY2U6IHBhcnNlRmxvYXQocm93WzddKSB8fCAwLFxuICAgICAgICAgICAgICAgIHN0YXR1czogcm93WzhdIHx8ICduZXcnLFxuICAgICAgICAgICAgICAgIGNyZWF0ZWRBdDogbmV3IERhdGUocm93WzldKSxcbiAgICAgICAgICAgICAgICByZWplY3Rpb25SZWFzb246IHJvd1sxMF0gfHwgJycsXG4gICAgICAgICAgICAgICAgcHJlcGFyYXRpb25UaW1lOiBwYXJzZUZsb2F0KHJvd1sxMV0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlT3JkZXIob3JkZXJJZDogc3RyaW5nLCB1cGRhdGVzOiBQYXJ0aWFsPE9yZGVyPik6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghU0hFRVRfSUQpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiR09PR0xFX1NIRUVUX0lEIGVudmlyb25tZW50IHZhcmlhYmxlIG5vdCBzZXQuIENhbm5vdCB1cGRhdGUgb3JkZXIuXCIpO1xuICAgIH1cbiAgICBjb25zdCBzaGVldHMgPSBnZXRTaGVldHNDbGllbnQoKTtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKCdPcmRlcnMhQTI6QScpOyAvLyBHZXQgYWxsIE9yZGVyIElEc1xuICAgIGlmICghcm93cykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDb3VsZCBub3QgcmVhZCBvcmRlcnMgZnJvbSBzaGVldC5cIik7XG4gICAgfVxuICAgIFxuICAgIGNvbnN0IHJvd0luZGV4ID0gcm93cy5maW5kSW5kZXgocm93ID0+IHJvd1swXSA9PT0gb3JkZXJJZCk7XG4gICAgaWYgKHJvd0luZGV4ID09PSAtMSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYE9yZGVyIHdpdGggSUQgJHtvcmRlcklkfSBub3QgZm91bmQuYCk7XG4gICAgfVxuXG4gICAgY29uc3Qgcm93VG9VcGRhdGUgPSByb3dJbmRleCArIDI7IC8vICsxIGZvciAwLWluZGV4aW5nLCArMSBmb3IgaGVhZGVyIHJvd1xuXG4gICAgLy8gVGhpcyBpcyBhIHNpbXBsaWZpZWQgdXBkYXRlLiBBIHJvYnVzdCBzb2x1dGlvbiB3b3VsZCByZWFkIHRoZSByb3csIHVwZGF0ZSBmaWVsZHMsIGFuZCB3cml0ZSBiYWNrLlxuICAgIC8vIEhlcmUsIHdlIGp1c3QgdXBkYXRlIHN0YXR1cyBhbmQgcmVhc29uLCB3aGljaCBhcmUgaW4gc3BlY2lmaWMgY29sdW1ucy5cbiAgICBpZiAodXBkYXRlcy5zdGF0dXMpIHtcbiAgICAgICAgIGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBTSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUkke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW3VwZGF0ZXMuc3RhdHVzXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGlmICh1cGRhdGVzLnJlamVjdGlvblJlYXNvbikge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IFNIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IGBPcmRlcnMhSyR7cm93VG9VcGRhdGV9YCxcbiAgICAgICAgICAgIHZhbHVlSW5wdXRPcHRpb246ICdVU0VSX0VOVEVSRUQnLFxuICAgICAgICAgICAgcmVxdWVzdEJvZHk6IHtcbiAgICAgICAgICAgICAgICB2YWx1ZXM6IFtbdXBkYXRlcy5yZWplY3Rpb25SZWFzb25dXVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG4gICAgIGlmICh1cGRhdGVzLnByZXBhcmF0aW9uVGltZSkge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IFNIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IGBPcmRlcnMhTCR7cm93VG9VcGRhdGV9YCxcbiAgICAgICAgICAgIHZhbHVlSW5wdXRPcHRpb246ICdVU0VSX0VOVEVSRUQnLFxuICAgICAgICAgICAgcmVxdWVzdEJvZHk6IHtcbiAgICAgICAgICAgICAgICB2YWx1ZXM6IFtbdXBkYXRlcy5wcmVwYXJhdGlvblRpbWVdXVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG4gICAgaWYgKHVwZGF0ZXMuaXRlbXMpIHtcbiAgICAgICAgIGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBTSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUcke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW0pTT04uc3RyaW5naWZ5KHVwZGF0ZXMuaXRlbXMpXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIFxuICAgIC8vIENsZWFyIGNhY2hlIGZvciBvcmRlcnMgc28gbmV4dCBmZXRjaCBnZXRzIGZyZXNoIGRhdGFcbiAgICBjYWNoZS5kZWxldGUoJ09yZGVycyFBMjpNJyk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6InlTQTBHc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/services/data:f8662f [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"00d57f62e9edccaaec5e07146265653d350d7f7dd5":"getButchers"},"src/services/sheetService.ts",""] */ __turbopack_context__.s({
    "getButchers": (()=>getButchers)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getButchers = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("00d57f62e9edccaaec5e07146265653d350d7f7dd5", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getButchers"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2hlZXRTZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIElNUE9SVEFOVDogVGhpcyBmaWxlIHNob3VsZCBiZSB1c2VkIG9uIHRoZSBzZXJ2ZXItc2lkZSwgZm9yIGV4YW1wbGUgaW4gTmV4dC5qcyBBUEkgcm91dGVzIG9yIGBnZXRTZXJ2ZXJTaWRlUHJvcHNgLlxuLy8gSXQgdXNlcyBBcHBsaWNhdGlvbiBEZWZhdWx0IENyZWRlbnRpYWxzIGZvciBhdXRoZW50aWNhdGlvbiBhbmQgc2hvdWxkIG5vdCBiZSBleHBvc2VkIHRvIHRoZSBjbGllbnQuXG5cbid1c2Ugc2VydmVyJztcblxuaW1wb3J0IHsgZ29vZ2xlIH0gZnJvbSAnZ29vZ2xlYXBpcyc7XG5pbXBvcnQgdHlwZSB7IEJ1dGNoZXIsIE9yZGVyLCBNZW51SXRlbSwgTWVudUNhdGVnb3J5IH0gZnJvbSAnQC9saWIvdHlwZXMnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5cbi8vIFpvZCBzY2hlbWFzIGZvciB2YWxpZGF0aW9uXG5jb25zdCBPcmRlckl0ZW1TY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBuYW1lOiB6LnN0cmluZygpLFxuICBxdWFudGl0eTogei5zdHJpbmcoKSxcbiAgY3V0VHlwZTogei5zdHJpbmcoKSxcbiAgcHJpY2U6IHoubnVtYmVyKCksXG4gIHByZXBhcmF0aW9uV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG4gIGZpbmFsV2VpZ2h0OiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuY29uc3QgT3JkZXJTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGlkOiB6LnN0cmluZygpLFxuICBjdXN0b21lcjogei5vYmplY3Qoe1xuICAgIG5hbWU6IHouc3RyaW5nKCksXG4gICAgcGhvbmU6IHouc3RyaW5nKCksXG4gICAgYWRkcmVzczogei5zdHJpbmcoKSxcbiAgICBtYXBMaW5rOiB6LnN0cmluZygpLFxuICB9KSxcbiAgYnV0Y2hlcklkOiB6LnN0cmluZygpLFxuICBidXRjaGVyTmFtZTogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxuICBpdGVtczogei5hcnJheShPcmRlckl0ZW1TY2hlbWEpLFxuICB0b3RhbFByaWNlOiB6Lm51bWJlcigpLFxuICBzdGF0dXM6IHouZW51bShbJ25ldycsICdhY2NlcHRlZCcsICdwcmVwYXJpbmcnLCAncHJlcGFyZWQnLCAncmVqZWN0ZWQnLCAncmVhZHkgdG8gcGlja3VwJ10pLFxuICByZWplY3Rpb25SZWFzb246IHouc3RyaW5nKCkub3B0aW9uYWwoKSxcbiAgY3JlYXRlZEF0OiB6LmRhdGUoKSxcbiAgcHJlcGFyYXRpb25UaW1lOiB6Lm51bWJlcigpLm9wdGlvbmFsKCksXG59KTtcblxuY29uc3QgQnV0Y2hlclNjaGVtYSA9IHoub2JqZWN0KHtcbiAgaWQ6IHouc3RyaW5nKCksXG4gIG5hbWU6IHouc3RyaW5nKCksXG4gIHVzZXJuYW1lOiB6LnN0cmluZygpLFxuICBwYXNzd29yZDogei5zdHJpbmcoKSwgLy8gV2UnbGwgZmV0Y2ggdGhlIHBhc3N3b3JkIGZvciBjb21wYXJpc29uXG4gIG1lbnU6IHouYXJyYXkoei5hbnkoKSksIC8vIE1lbnUgaXMgaGFuZGxlZCBzZXBhcmF0ZWx5XG59KTtcblxuXG5jb25zdCBnZXRBdXRoID0gKCkgPT4ge1xuICAgIHJldHVybiBuZXcgZ29vZ2xlLmF1dGguR29vZ2xlQXV0aCh7XG4gICAgICAgIC8vIFNjb3BlcyBjYW4gYmUgc3BlY2lmaWVkIGVpdGhlciBoZXJlIG9yIHByb3ZpZGVkIHRvIHRoZSBjbGllbnQgaW5zdGFuY2UuXG4gICAgICAgIHNjb3BlczogWydodHRwczovL3d3dy5nb29nbGVhcGlzLmNvbS9hdXRoL3NwcmVhZHNoZWV0cyddLFxuICAgIH0pO1xufTtcblxuY29uc3QgZ2V0U2hlZXRzQ2xpZW50ID0gKCkgPT4ge1xuICAgIGNvbnN0IGF1dGggPSBnZXRBdXRoKCk7XG4gICAgcmV0dXJuIGdvb2dsZS5zaGVldHMoeyB2ZXJzaW9uOiAndjQnLCBhdXRoIH0pO1xufVxuXG5jb25zdCBTSEVFVF9JRCA9IHByb2Nlc3MuZW52LkdPT0dMRV9TSEVFVF9JRDtcblxuLy8gQSBzaW1wbGUgaW4tbWVtb3J5IGNhY2hlIHRvIGF2b2lkIHJlLWZldGNoaW5nIHRoZSBzYW1lIGRhdGEgdG9vIG9mdGVuLlxuY29uc3QgY2FjaGUgPSBuZXcgTWFwPHN0cmluZywgeyBkYXRhOiBhbnksIHRpbWVzdGFtcDogbnVtYmVyIH0+KCk7XG5jb25zdCBDQUNIRV9UVEwgPSA1ICogMTAwMDsgLy8gNSBzZWNvbmRzXG5cbmFzeW5jIGZ1bmN0aW9uIGdldFNoZWV0RGF0YShyYW5nZTogc3RyaW5nKSB7XG4gICAgaWYgKCFTSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJHT09HTEVfU0hFRVRfSUQgaXMgbm90IHNldC4gUmV0dXJuaW5nIGVtcHR5IGRhdGEuXCIpO1xuICAgICAgICByZXR1cm4gW107XG4gICAgfVxuICAgIGNvbnN0IGNhY2hlZEVudHJ5ID0gY2FjaGUuZ2V0KHJhbmdlKTtcbiAgICBpZiAoY2FjaGVkRW50cnkgJiYgKERhdGUubm93KCkgLSBjYWNoZWRFbnRyeS50aW1lc3RhbXAgPCBDQUNIRV9UVEwpKSB7XG4gICAgICAgIHJldHVybiBjYWNoZWRFbnRyeS5kYXRhO1xuICAgIH1cblxuICAgIGNvbnN0IHNoZWV0cyA9IGdldFNoZWV0c0NsaWVudCgpO1xuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMuZ2V0KHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IFNIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IHJhbmdlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgZGF0YSA9IHJlc3BvbnNlLmRhdGEudmFsdWVzO1xuICAgICAgICBjYWNoZS5zZXQocmFuZ2UsIHsgZGF0YSwgdGltZXN0YW1wOiBEYXRlLm5vdygpIH0pO1xuICAgICAgICByZXR1cm4gZGF0YTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBjb25zb2xlLmVycm9yKGBFcnJvciBmZXRjaGluZyBzaGVldCBkYXRhIGZvciByYW5nZSAke3JhbmdlfTpgLCBlcnJvcik7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgQ291bGQgbm90IGZldGNoIGRhdGEgZnJvbSBzaGVldCBmb3IgcmFuZ2U6ICR7cmFuZ2V9YCk7XG4gICAgfVxufVxuXG5cbi8vIC0tLSBCdXRjaGVyIGFuZCBBdXRoIEZ1bmN0aW9ucyAtLS1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEJ1dGNoZXJzKCk6IFByb21pc2U8T21pdDxCdXRjaGVyLCAncGFzc3dvcmRfYmNyeXB0JyB8ICdtZW51Jz5bXT4ge1xuICAgIGlmICghU0hFRVRfSUQpIHJldHVybiBbXTtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKCdCdXRjaGVycyFBMjpEJyk7XG4gICAgaWYgKCFyb3dzKSByZXR1cm4gW107XG5cbiAgICByZXR1cm4gcm93cy5tYXAocm93ID0+ICh7XG4gICAgICAgIGlkOiByb3dbMF0sXG4gICAgICAgIG5hbWU6IHJvd1sxXSxcbiAgICAgICAgdXNlcm5hbWU6IHJvd1syXSxcbiAgICAgICAgcGFzc3dvcmQ6IHJvd1szXSAvLyBUaGlzIGlzIHBhc3N3b3JkX2JjcnlwdCBpbiB0eXBlLCBidXQgcGxhaW4gaGVyZVxuICAgIH0pKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGF1dGhlbnRpY2F0ZUJ1dGNoZXIodXNlcm5hbWU6IHN0cmluZywgcGFzczogc3RyaW5nKTogUHJvbWlzZTxCdXRjaGVyIHwgbnVsbD4ge1xuICAgIGNvbnN0IGJ1dGNoZXJzID0gYXdhaXQgZ2V0QnV0Y2hlcnMoKTtcbiAgICBjb25zdCBmb3VuZFVzZXIgPSBidXRjaGVycy5maW5kKGIgPT4gYi51c2VybmFtZSA9PT0gdXNlcm5hbWUgJiYgYi5wYXNzd29yZCA9PT0gcGFzcyk7XG4gICAgaWYgKGZvdW5kVXNlcikge1xuICAgICAgICAvLyBEb24ndCBzZW5kIHBhc3N3b3JkIHRvIGNsaWVudFxuICAgICAgICBjb25zdCB7IHBhc3N3b3JkLCAuLi51c2VyIH0gPSBmb3VuZFVzZXI7XG4gICAgICAgIHJldHVybiB1c2VyIGFzIEJ1dGNoZXI7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xufVxuXG4vLyAtLS0gTWVudSBGdW5jdGlvbnMgLS0tXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRCdXRjaGVyTWVudShidXRjaGVySWQ6IHN0cmluZyk6IFByb21pc2U8TWVudUNhdGVnb3J5W10+IHtcbiAgICBpZiAoIVNIRUVUX0lEKSByZXR1cm4gW107XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YSgnTWVudUl0ZW1zIUEyOkknKTsgLy8gQXNzdW1pbmcgTWVudUl0ZW1zIHNoZWV0IGV4aXN0c1xuICAgIGlmICghcm93cykgcmV0dXJuIFtdO1xuXG4gICAgY29uc3QgaXRlbXM6IE1lbnVJdGVtW10gPSByb3dzXG4gICAgICAuZmlsdGVyKHJvdyA9PiByb3dbMF0gPT09IGJ1dGNoZXJJZCkgLy8gRmlsdGVyIGJ5IGJ1dGNoZXJJZFxuICAgICAgLm1hcChyb3cgPT4gKHtcbiAgICAgICAgbmFtZTogcm93WzJdLFxuICAgICAgICBtYWxheWFsYW06IHJvd1szXSB8fCAnJyxcbiAgICAgICAgbWFuZ2xpc2g6IHJvd1s0XSB8fCAnJyxcbiAgICAgICAgY2F0ZWdvcnk6IHJvd1sxXSxcbiAgICAgICAgcHJpY2U6IHBhcnNlRmxvYXQocm93WzVdKSB8fCAwLFxuICAgICAgICBhdmFpbGFibGU6IHJvd1s2XSA9PT0gJ1RSVUUnLFxuICAgICAgICB1bml0OiByb3dbN10gPT09ICdub3MnID8gJ25vcycgOiAnd2VpZ2h0JyxcbiAgICAgICAgc2l6ZTogWydzbWFsbCcsICdtZWRpdW0nLCAnYmlnJywgJ2FsbCddLmluY2x1ZGVzKHJvd1s4XSkgPyByb3dbOF0gOiAnYWxsJyxcbiAgICAgICAgbm9zRGV0YWlsczogcm93WzddID09PSAnbm9zJyA/IHsgbWluV2VpZ2h0OiBwYXJzZUZsb2F0KHJvd1s5XSkgfHwgMCwgbWF4V2VpZ2h0OiBwYXJzZUZsb2F0KHJvd1sxMF0pIHx8IDAgfSA6IHVuZGVmaW5lZCxcbiAgICAgIH0pKTtcbiAgICAgIFxuICAgIC8vIEdyb3VwIGl0ZW1zIGJ5IGNhdGVnb3J5XG4gICAgY29uc3QgY2F0ZWdvcmllczogeyBba2V5OiBzdHJpbmddOiBNZW51SXRlbVtdIH0gPSB7fTtcbiAgICBpdGVtcy5mb3JFYWNoKGl0ZW0gPT4ge1xuICAgICAgICBpZiAoIWNhdGVnb3JpZXNbaXRlbS5jYXRlZ29yeV0pIHtcbiAgICAgICAgICAgIGNhdGVnb3JpZXNbaXRlbS5jYXRlZ29yeV0gPSBbXTtcbiAgICAgICAgfVxuICAgICAgICBjYXRlZ29yaWVzW2l0ZW0uY2F0ZWdvcnldLnB1c2goaXRlbSk7XG4gICAgfSk7XG5cbiAgICByZXR1cm4gT2JqZWN0LmtleXMoY2F0ZWdvcmllcykubWFwKGNhdGVnb3J5TmFtZSA9PiAoe1xuICAgICAgICBuYW1lOiBjYXRlZ29yeU5hbWUsXG4gICAgICAgIGl0ZW1zOiBjYXRlZ29yaWVzW2NhdGVnb3J5TmFtZV0sXG4gICAgfSkpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlQnV0Y2hlck1lbnUoYnV0Y2hlcklkOiBzdHJpbmcsIG1lbnU6IE1lbnVDYXRlZ29yeVtdKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKCFTSEVFVF9JRCkge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJHT09HTEVfU0hFRVRfSUQgaXMgbm90IHNldC4gU2tpcHBpbmcgbWVudSB1cGRhdGUuXCIpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIC8vIFRoaXMgaXMgYSBjb21wbGV4IG9wZXJhdGlvbi4gQSBzaW1wbGlmaWVkIGFwcHJvYWNoOlxuICAgIC8vIDEuIFJlYWQgYWxsIG1lbnUgaXRlbXMuXG4gICAgLy8gMi4gRmlsdGVyIG91dCBpdGVtcyBmb3IgdGhlIGN1cnJlbnQgYnV0Y2hlci5cbiAgICAvLyAzLiBBcHBlbmQgdGhlIHVwZGF0ZWQgaXRlbXMuXG4gICAgLy8gNC4gQ2xlYXIgdGhlIHNoZWV0IHJhbmdlIGZvciB0aGF0IGJ1dGNoZXIgYW5kIHdyaXRlIHRoZSBuZXcgZGF0YS5cbiAgICAvLyBGb3IgdGhpcyBleGFtcGxlLCB3ZSdsbCBqdXN0IGxvZyB0aGUgYWN0aW9uLiBBIGZ1bGwgaW1wbGVtZW50YXRpb24gd291bGQgYmUgbXVjaCBtb3JlIGludm9sdmVkLlxuICAgIGNvbnNvbGUubG9nKGBVcGRhdGluZyBtZW51IGZvciBidXRjaGVyICR7YnV0Y2hlcklkfSBpbiBHb29nbGUgU2hlZXRzLmApO1xuICAgIGNvbnNvbGUubG9nKEpTT04uc3RyaW5naWZ5KG1lbnUsIG51bGwsIDIpKTtcbiAgICAvLyBJbiBhIHJlYWwgaW1wbGVtZW50YXRpb24sIHlvdSB3b3VsZCB1c2Ugc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlIG9yIC5iYXRjaFVwZGF0ZVxufVxuXG5cbi8vIC0tLSBPcmRlciBGdW5jdGlvbnMgLS0tXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRPcmRlcnMoYnV0Y2hlcklkOiBzdHJpbmcpOiBQcm9taXNlPE9yZGVyW10+IHtcbiAgICBpZiAoIVNIRUVUX0lEKSByZXR1cm4gW107XG4gICAgY29uc3Qgcm93cyA9IGF3YWl0IGdldFNoZWV0RGF0YSgnT3JkZXJzIUEyOk0nKTsgLy8gQXNzdW1pbmcgT3JkZXJzIHNoZWV0IGV4aXN0c1xuICAgIGlmICghcm93cykgcmV0dXJuIFtdO1xuXG4gICAgcmV0dXJuIHJvd3NcbiAgICAgICAgLmZpbHRlcihyb3cgPT4gcm93WzRdID09PSBidXRjaGVySWQpIC8vIEZpbHRlciBieSBCdXRjaGVyIElEXG4gICAgICAgIC5tYXAocm93ID0+IHtcbiAgICAgICAgICAgIGxldCBpdGVtcyA9IFtdO1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAvLyBBc3N1bWluZyBpdGVtcyBhcmUgc3RvcmVkIGFzIGEgSlNPTiBzdHJpbmcgaW4gYSBzaW5nbGUgY2VsbFxuICAgICAgICAgICAgICAgIGl0ZW1zID0gSlNPTi5wYXJzZShyb3dbNl0pOyBcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIC8vIEhhbmRsZSBjYXNlcyB3aGVyZSBpdCBtaWdodCBub3QgYmUgdmFsaWQgSlNPTlxuICAgICAgICAgICAgICAgIGl0ZW1zID0gW3tpZDogJ3BhcnNlLWVycicsIG5hbWU6ICdJbnZhbGlkIEl0ZW0gRGF0YScsIHF1YW50aXR5OiAnTi9BJywgY3V0VHlwZTogJ04vQScsIHByaWNlOiAwfV07XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHJldHVybiBPcmRlclNjaGVtYS5wYXJzZSh7XG4gICAgICAgICAgICAgICAgaWQ6IHJvd1swXSxcbiAgICAgICAgICAgICAgICBjdXN0b21lcjoge1xuICAgICAgICAgICAgICAgICAgICBuYW1lOiByb3dbMV0sXG4gICAgICAgICAgICAgICAgICAgIHBob25lOiByb3dbMl0sXG4gICAgICAgICAgICAgICAgICAgIGFkZHJlc3M6IHJvd1szXSxcbiAgICAgICAgICAgICAgICAgICAgbWFwTGluazogJ2h0dHBzOi8vbWFwcy5nb29nbGUuY29tJywgLy8gUGxhY2Vob2xkZXJcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJJZDogcm93WzRdLFxuICAgICAgICAgICAgICAgIGJ1dGNoZXJOYW1lOiByb3dbNV0gfHwgJycsXG4gICAgICAgICAgICAgICAgaXRlbXM6IGl0ZW1zLFxuICAgICAgICAgICAgICAgIHRvdGFsUHJpY2U6IHBhcnNlRmxvYXQocm93WzddKSB8fCAwLFxuICAgICAgICAgICAgICAgIHN0YXR1czogcm93WzhdIHx8ICduZXcnLFxuICAgICAgICAgICAgICAgIGNyZWF0ZWRBdDogbmV3IERhdGUocm93WzldKSxcbiAgICAgICAgICAgICAgICByZWplY3Rpb25SZWFzb246IHJvd1sxMF0gfHwgJycsXG4gICAgICAgICAgICAgICAgcHJlcGFyYXRpb25UaW1lOiBwYXJzZUZsb2F0KHJvd1sxMV0pIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlT3JkZXIob3JkZXJJZDogc3RyaW5nLCB1cGRhdGVzOiBQYXJ0aWFsPE9yZGVyPik6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghU0hFRVRfSUQpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiR09PR0xFX1NIRUVUX0lEIGVudmlyb25tZW50IHZhcmlhYmxlIG5vdCBzZXQuIENhbm5vdCB1cGRhdGUgb3JkZXIuXCIpO1xuICAgIH1cbiAgICBjb25zdCBzaGVldHMgPSBnZXRTaGVldHNDbGllbnQoKTtcbiAgICBjb25zdCByb3dzID0gYXdhaXQgZ2V0U2hlZXREYXRhKCdPcmRlcnMhQTI6QScpOyAvLyBHZXQgYWxsIE9yZGVyIElEc1xuICAgIGlmICghcm93cykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDb3VsZCBub3QgcmVhZCBvcmRlcnMgZnJvbSBzaGVldC5cIik7XG4gICAgfVxuICAgIFxuICAgIGNvbnN0IHJvd0luZGV4ID0gcm93cy5maW5kSW5kZXgocm93ID0+IHJvd1swXSA9PT0gb3JkZXJJZCk7XG4gICAgaWYgKHJvd0luZGV4ID09PSAtMSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYE9yZGVyIHdpdGggSUQgJHtvcmRlcklkfSBub3QgZm91bmQuYCk7XG4gICAgfVxuXG4gICAgY29uc3Qgcm93VG9VcGRhdGUgPSByb3dJbmRleCArIDI7IC8vICsxIGZvciAwLWluZGV4aW5nLCArMSBmb3IgaGVhZGVyIHJvd1xuXG4gICAgLy8gVGhpcyBpcyBhIHNpbXBsaWZpZWQgdXBkYXRlLiBBIHJvYnVzdCBzb2x1dGlvbiB3b3VsZCByZWFkIHRoZSByb3csIHVwZGF0ZSBmaWVsZHMsIGFuZCB3cml0ZSBiYWNrLlxuICAgIC8vIEhlcmUsIHdlIGp1c3QgdXBkYXRlIHN0YXR1cyBhbmQgcmVhc29uLCB3aGljaCBhcmUgaW4gc3BlY2lmaWMgY29sdW1ucy5cbiAgICBpZiAodXBkYXRlcy5zdGF0dXMpIHtcbiAgICAgICAgIGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBTSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUkke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW3VwZGF0ZXMuc3RhdHVzXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGlmICh1cGRhdGVzLnJlamVjdGlvblJlYXNvbikge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IFNIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IGBPcmRlcnMhSyR7cm93VG9VcGRhdGV9YCxcbiAgICAgICAgICAgIHZhbHVlSW5wdXRPcHRpb246ICdVU0VSX0VOVEVSRUQnLFxuICAgICAgICAgICAgcmVxdWVzdEJvZHk6IHtcbiAgICAgICAgICAgICAgICB2YWx1ZXM6IFtbdXBkYXRlcy5yZWplY3Rpb25SZWFzb25dXVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG4gICAgIGlmICh1cGRhdGVzLnByZXBhcmF0aW9uVGltZSkge1xuICAgICAgICAgYXdhaXQgc2hlZXRzLnNwcmVhZHNoZWV0cy52YWx1ZXMudXBkYXRlKHtcbiAgICAgICAgICAgIHNwcmVhZHNoZWV0SWQ6IFNIRUVUX0lELFxuICAgICAgICAgICAgcmFuZ2U6IGBPcmRlcnMhTCR7cm93VG9VcGRhdGV9YCxcbiAgICAgICAgICAgIHZhbHVlSW5wdXRPcHRpb246ICdVU0VSX0VOVEVSRUQnLFxuICAgICAgICAgICAgcmVxdWVzdEJvZHk6IHtcbiAgICAgICAgICAgICAgICB2YWx1ZXM6IFtbdXBkYXRlcy5wcmVwYXJhdGlvblRpbWVdXVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG4gICAgaWYgKHVwZGF0ZXMuaXRlbXMpIHtcbiAgICAgICAgIGF3YWl0IHNoZWV0cy5zcHJlYWRzaGVldHMudmFsdWVzLnVwZGF0ZSh7XG4gICAgICAgICAgICBzcHJlYWRzaGVldElkOiBTSEVFVF9JRCxcbiAgICAgICAgICAgIHJhbmdlOiBgT3JkZXJzIUcke3Jvd1RvVXBkYXRlfWAsXG4gICAgICAgICAgICB2YWx1ZUlucHV0T3B0aW9uOiAnVVNFUl9FTlRFUkVEJyxcbiAgICAgICAgICAgIHJlcXVlc3RCb2R5OiB7XG4gICAgICAgICAgICAgICAgdmFsdWVzOiBbW0pTT04uc3RyaW5naWZ5KHVwZGF0ZXMuaXRlbXMpXV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIFxuICAgIC8vIENsZWFyIGNhY2hlIGZvciBvcmRlcnMgc28gbmV4dCBmZXRjaCBnZXRzIGZyZXNoIGRhdGFcbiAgICBjYWNoZS5kZWxldGUoJ09yZGVycyFBMjpNJyk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6ImlTQTZGc0IifQ==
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$026d5d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/services/data:026d5d [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$f8662f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/services/data:f8662f [app-client] (ecmascript) <text/javascript>");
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
                    const allButchers = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$f8662f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getButchers"])();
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
            const foundUser = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$data$3a$026d5d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["authenticateButcher"])(username, pass);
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

//# sourceMappingURL=src_fd26fcf7._.js.map