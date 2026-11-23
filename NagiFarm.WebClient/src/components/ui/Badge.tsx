import { cn } from "@/lib/utlis";

export type BadgeVariant =
    | "lunas"
    | "hutang"
    | "cicilan"
    | "neutral"
    | "fixed"
    | "variable";

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
    lunas: "bg-emerald-100 text-emerald-800",
    hutang: "bg-rose-100 text-rose-800",
    cicilan: "bg-amber-100 text-amber-800",
    neutral: "bg-zinc-100 text-zinc-700",
    fixed: "bg-amber-100 text-amber-800",
    variable: "bg-rose-100 text-rose-800",
};

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
                variantStyles[variant],
                className
            )}
        >
            {children}
        </span>
    );
}
