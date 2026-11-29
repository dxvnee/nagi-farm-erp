"use client";

import { useEffect, useState } from "react";
import { toast, type ToastPayload } from "@/lib/toast";
import { Toast } from "@/components/ui/Toast";

export function Toaster() {
    const [items, setItems] = useState<ToastPayload[]>([]);

    const dismiss = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    useEffect(() => {
        const unsubscribe = toast.subscribe((item) => {
            setItems((prev) => [...prev, item]);
            setTimeout(() => dismiss(item.id), 3500);
        });

        return () => {
            unsubscribe();
        };
    }, []);

    if (items.length === 0) return null;

    return (
        <div className="pointer-events-none fixed top-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0">
            {items.map((item) => (
                <Toast
                    key={item.id}
                    title={item.title}
                    message={item.message}
                    variant={item.variant}
                    onClose={() => dismiss(item.id)}
                    className="pointer-events-auto"
                />
            ))}
        </div>
    );
}