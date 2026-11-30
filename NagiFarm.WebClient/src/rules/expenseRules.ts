import { CostType, CreateExpensePayload } from "@/types/expense";

export interface ExpenseFormValues {
    expenseDate: string;
    category: string;
    costType: CostType;
    paymentMethod: string;
    description: string;
    quantityInput: string;
    unit: string;
    unitPriceInput: string;
    notes: string;
    receiptFile: File | null;
}

export function calculateExpenseTotal(quantityInput: string, unitPriceInput: string): number {
    const qty = Number.parseFloat(quantityInput) || 0;
    const price = Number.parseFloat(unitPriceInput) || 0;
    return Math.max(0, qty * price);
}

export function validateExpenseForm(values: ExpenseFormValues): string | null {
    const total = calculateExpenseTotal(values.quantityInput, values.unitPriceInput);

    if (!values.expenseDate) return "Tanggal pengeluaran wajib diisi.";
    if (!values.description.trim()) return "Keterangan pengeluaran wajib diisi.";
    if ((Number.parseFloat(values.quantityInput) || 0) <= 0) {
        return "Kuantitas pengeluaran harus lebih besar dari 0.";
    }
    if ((Number.parseFloat(values.unitPriceInput) || 0) <= 0) {
        return "Harga satuan harus lebih besar dari 0.";
    }
    if (total <= 0) return "Total nominal pengeluaran harus lebih besar dari 0.";

    return null;
}

export function buildCreateExpensePayload(values: ExpenseFormValues): CreateExpensePayload {
    const quantity = Number.parseFloat(values.quantityInput) || 0;
    const unitPrice = Number.parseFloat(values.unitPriceInput) || 0;

    return {
        expenseDate: values.expenseDate,
        category: values.category,
        costType: values.costType,
        paymentMethod: values.paymentMethod,
        description: values.description.trim(),
        quantity,
        unit: values.unit.trim() || "unit",
        unitPrice,
        amount: Math.max(0, quantity * unitPrice),
        receiptFile: values.receiptFile,
        notes: values.notes.trim() || undefined,
    };
}