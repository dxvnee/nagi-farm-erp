"use client";

import { useState, useRef, useEffect } from "react";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";

export interface BuyerOption {
    id: string;
    name: string;
    phoneNumber?: string | null;
    address?: string | null;
}

interface BuyerSelectorProps {
    value: string;
    onChange: (name: string) => void;
    buyers: BuyerOption[];
    onCreateBuyer: (data: {
        name: string;
        phoneNumber?: string;
        address?: string;
    }) => void | BuyerOption | null | Promise<void | BuyerOption | null>;
}

export function BuyerSelector({ value, onChange, buyers, onCreateBuyer }: BuyerSelectorProps) {
    const [open, setOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [saving, setSaving] = useState(false);
    const [modalError, setModalError] = useState("");
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleOutside(e: MouseEvent) {
            if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
        }
        document.addEventListener("mousedown", handleOutside);
        return () => document.removeEventListener("mousedown", handleOutside);
    }, []);

    const q = value.trim().toLowerCase();
    const filtered = buyers.filter((b) => b.name.toLowerCase().includes(q));
    const exactMatch = buyers.some((b) => b.name.toLowerCase() === q);

    function openAddModal() {
        setName(value.trim());
        setPhone("");
        setAddress("");
        setModalError("");
        setOpen(false);
        setModalOpen(true);
    }

    async function handleSaveBuyer() {
        if (!name.trim()) return setModalError("Nama pembeli wajib diisi.");
        setSaving(true);
        setModalError("");
        try {
            const created = await onCreateBuyer({
                name: name.trim(),
                phoneNumber: phone.trim() || undefined,
                address: address.trim() || undefined,
            });
            onChange(created?.name ?? name.trim());
            setModalOpen(false);
        } catch (err) {
            setModalError(err instanceof Error ? err.message : "Gagal menyimpan pembeli.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <div ref={boxRef} className="relative">
            <InputField
                id="pembeli"
                label="Pembeli"
                placeholder="Ketik nama pembeli..."
                value={value}
                onFocus={() => setOpen(true)}
                onChange={(e) => {
                    onChange(e.target.value);
                    setOpen(true);
                }}
                autoComplete="off"
                required
            />

            {open && (
                <div className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-zinc-200 bg-white py-1 shadow-sm">
                    {filtered.map((b) => (
                        <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                                onChange(b.name);
                                setOpen(false);
                            }}
                            className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-zinc-800 hover:bg-zinc-50"
                        >
                            <span className="font-medium">{b.name}</span>
                            {b.phoneNumber && <span className="text-xs text-zinc-400">{b.phoneNumber}</span>}
                        </button>
                    ))}

                    {!exactMatch && (
                        <button
                            type="button"
                            onClick={openAddModal}
                            className="flex w-full items-center justify-between border-t border-zinc-100 px-3 py-2 text-left text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                        >
                            <span>+ Tambah {value.trim() ? `"${value.trim()}"` : "pembeli baru"}</span>
                            <span className="text-xs text-zinc-400">Simpan ke DB</span>
                        </button>
                    )}

                    {filtered.length === 0 && exactMatch && (
                        <div className="px-3 py-2 text-xs text-zinc-400">Tidak ada hasil</div>
                    )}
                </div>
            )}

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
                        <h4 className="mb-3 text-sm font-bold text-zinc-900">Tambah pembeli baru</h4>
                        <div
                            className="space-y-3"
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleSaveBuyer();
                                }
                            }}
                        >
                            <InputField id="buyer-name" label="Nama" value={name} onChange={(e) => setName(e.target.value)} required />
                            <InputField id="buyer-phone" label="Telepon" placeholder="Opsional" value={phone} onChange={(e) => setPhone(e.target.value)} />
                            <InputField id="buyer-address" label="Alamat" placeholder="Opsional" value={address} onChange={(e) => setAddress(e.target.value)} />
                            {modalError && <p className="text-xs text-red-600">{modalError}</p>}
                            <div className="flex justify-end gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="rounded-xl border border-zinc-200 px-3 py-1.5 text-sm text-zinc-600 hover:bg-zinc-50"
                                >
                                    Batal
                                </button>
                                <Button
                                    type="button"
                                    onClick={handleSaveBuyer}
                                    loading={saving}
                                    loadingText="Menyimpan..."
                                    className="rounded-xl"
                                >
                                    Simpan
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}