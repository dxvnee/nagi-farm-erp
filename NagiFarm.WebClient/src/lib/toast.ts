export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastPayload {
    id: string;
    title: string;
    message?: string;
    variant: ToastVariant;
}

type Listener = (toast: ToastPayload) => void;

const listeners = new Set<Listener>();

function emit(title: string, variant: ToastVariant, message?: string) {
    const payload: ToastPayload = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title,
        message,
        variant,
    };
    listeners.forEach((fn) => fn(payload));
}

export const toast = {
    success: (title: string, message?: string) => emit(title, "success", message),
    error: (title: string, message?: string) => emit(title, "error", message),
    warning: (title: string, message?: string) => emit(title, "warning", message),
    info: (title: string, message?: string) => emit(title, "info", message),
    subscribe(fn: Listener) {
        listeners.add(fn);
        return () => {
            listeners.delete(fn);
        };
    },
};