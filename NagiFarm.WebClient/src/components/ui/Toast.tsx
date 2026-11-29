
import { cn } from "@/lib/utlis";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";;

export type ToastVariant = "success" | "error" | "warning" | "info";

interface ToastProps {
    title: string;
    message?: string;
    variant?: ToastVariant;
    onClose?: () => void;
    className?: string;
}

const variantStyles: Record<ToastVariant, string> = {
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-rose-200 bg-rose-50 text-rose-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    info: "border-blue-200 bg-blue-50 text-blue-800",
};

const variantIcons = {
    success: CheckCircle2,
    error: XCircle,
    warning: AlertTriangle,
    info: Info,
};

export function Toast({
    title,
    message,
    variant = "success",
    onClose,
    className,
}: ToastProps) {
    const Icon = variantIcons[variant];

    return (
        <div
            role={variant === "error" ? "alert" : "status"}
            className={cn(
                "flex w-full max-w-sm items-start gap-3 rounded-xl border p-4 shadow-lg",
                variantStyles[variant],
                className
            )}
        >
            <Icon className="mt-0.5 h-5 w-5 shrink-0" />

            <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{title}</p>

                {message && (
                    <p className="mt-1 text-sm opacity-80">
                        {message}
                    </p>
                )}
            </div>

            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup notifikasi"
                    className="shrink-0 rounded-md p-1 opacity-60 transition hover:bg-black/5 hover:opacity-100"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
}
