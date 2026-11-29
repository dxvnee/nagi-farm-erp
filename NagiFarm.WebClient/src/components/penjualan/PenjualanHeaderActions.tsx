"use client";

import { Plus } from "lucide-react";
import { Button } from "../ui/Button";
import { Dialog } from "../ui/Dialog";
import { useState } from "react";
import { InputPenjualanForm } from "./InputPenjualanForm";
import { sellService } from "@/services/sellService";
import type { CreateSellPayload } from "@/types/sell";

export function PenjualanHeaderActions() {
    const [open, setOpen] = useState(false);

    async function handleSaleSubmit(payload: CreateSellPayload) {
        await sellService.create(payload);
        setOpen(false);
    }

    return (
        <div className="flex items-center gap-2">
            <Button
                type="button"
                onClick={() => setOpen(true)}
                className="px-4 py-2"
            >
                <Plus className="h-3.5 w-3.5" />
                <span>Penjualan baru</span>
            </Button>
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                title="Input Penjualan"
                description="Catat hasil penjualan baru untuk memperbarui stok kebun."
            >
                <InputPenjualanForm
                    onSubmit={handleSaleSubmit}
                    onCancel={() => setOpen(false)}
                />
            </Dialog>
        </div>
    );
}
