"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { InputPanenForm } from "./InputPanenForm";
import { Button } from "../ui/Button";
import { harvestService } from "@/services/harvestService";
import { CreateHarvestPayload } from "@/types/harvest";

export function InputPanenDialogTrigger() {
    const [open, setOpen] = useState(false);

    async function handleHarvestSubmit(payload: CreateHarvestPayload) {
        await harvestService.create(payload);
        setOpen(false);
    }

    return (
        <>
            <Button
                type="button"
                onClick={() => setOpen(true)}
                className="px-4 py-2"
            >
                <Plus className="h-4 w-4" />
                <span>Input panen</span>
            </Button>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                title="Input Panen"
                description="Catat hasil panen baru untuk memperbarui stok kebun."
            >
                <InputPanenForm
                    onSubmit={handleHarvestSubmit}
                    onCancel={() => setOpen(false)}
                />
            </Dialog>
        </>
    );
}
