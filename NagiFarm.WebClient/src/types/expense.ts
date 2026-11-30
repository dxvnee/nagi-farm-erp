export type CostType = "Fixed" | "Variable";

export const kategoriPengeluaranOptions = [
    { label: "Pupuk", value: "Pupuk" },
    { label: "Gaji pekerja", value: "Gaji pekerja" },
    { label: "Listrik pompa", value: "Listrik pompa" },
    { label: "Kemasan", value: "Kemasan" },
    { label: "BBM angkut", value: "BBM angkut" },
    { label: "Penyusutan", value: "Penyusutan" },
    { label: "Perawatan", value: "Perawatan" },
    { label: "Lainnya", value: "Lainnya" },
];

export const jenisBiayaOptions = [
    { label: "Variable", value: "Variable" },
    { label: "Fixed", value: "Fixed" },
];

export const metodeBayarPengeluaranOptions = [
    { label: "Kas / Tunai", value: "Kas / Tunai" },
    { label: "Transfer Bank", value: "Transfer Bank" },
    { label: "Hutang / Tempo", value: "Hutang / Tempo" },
];

export interface Expense {
    id: string;
    expenseDate: string;
    category: string;
    costType: CostType | string;
    paymentMethod: string;
    description: string;
    quantity?: number;
    unit?: string;
    unitPrice?: number;
    amount: number;
    receiptUrl?: string | null;
    notes?: string | null;
    createdAt?: string;
}

export interface CreateExpensePayload {
    expenseDate: string;
    category: string;
    costType: CostType;
    paymentMethod: string;
    description: string;
    quantity?: number;
    unit?: string;
    unitPrice?: number;
    amount: number;
    receiptFile?: File | null;
    notes?: string;
}

export interface ExpenseTemplate {
    id: string;
    description: string;
    category: string;
    costType: CostType | string;
    unitPrice: number;
    unit: string;
    createdAt?: string;
}

export type CreateExpenseTemplatePayload = Omit<ExpenseTemplate, "id" | "createdAt">;

export type UpdateExpenseTemplatePayload = Omit<ExpenseTemplate, "id" | "createdAt">;

export type UpdateExpensePayload = CreateExpensePayload;