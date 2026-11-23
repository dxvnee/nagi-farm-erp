import { cn } from "@/lib/utlis";
import { X } from "lucide-react";

export interface XButtonInterface {
    onClick: () => void,
    classname?: string,
}

export function XButton({ onClick, classname }: XButtonInterface) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Tutup dialog"
            className={cn(`rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600`, classname)}
        >
            <X className="h-4 w-4" />
        </button>
    )
}