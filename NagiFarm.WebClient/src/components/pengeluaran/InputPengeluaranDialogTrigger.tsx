"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "../ui/Button";
import { Dialog } from "../ui/Dialog";
import { InputPengeluaranForm } from "./InputPengeluaranForm";
import type { CreateExpensePayload } from "@/types/expense";

export function InputPengeluaranDialogTrigger() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button
                type="button"
                onClick={() => setOpen(true)}
                className="px-4 py-2"
            >
                <Plus className="h-3.5 w-3.5" />
                <span>Pengeluaran</span>
            </Button>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                title="Input Pengeluaran"
                description="Catat pengeluaran operasional baru untuk memperbarui pembukuan kebun."
            >
                <InputPengeluaranForm
                    onSubmit={() => setOpen(false)}
                    onCancel={() => setOpen(false)}
                />
            </Dialog>
        </>
    );
}
