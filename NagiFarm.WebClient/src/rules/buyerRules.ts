import { BuyerResponse, CreateBuyerPayload, UpdateBuyerPayload } from "@/types/buyer";

export function normalizeBuyerName(input: string | CreateBuyerPayload): string {
    const raw = typeof input === "string" ? input : input.name;
    return raw.trim();
}

export function findDuplicateBuyer(buyers: BuyerResponse[], name: string): BuyerResponse | undefined {
    const target = name.toLowerCase();
    return buyers.find((b) => b.name.toLowerCase() === target);
}

export function buildCreateBuyerPayload(input: string | CreateBuyerPayload): CreateBuyerPayload {
    const name = normalizeBuyerName(input);
    if (typeof input === "string") {
        return { name };
    }

    return {
        name,
        phoneNumber: input.phoneNumber?.trim() || undefined,
        address: input.address?.trim() || undefined,
    };
}

export function buildUpdateBuyerPayload(payload: UpdateBuyerPayload): UpdateBuyerPayload {
    return {
        name: payload.name.trim(),
        phoneNumber: payload.phoneNumber?.trim() || null,
        address: payload.address?.trim() || null,
    };
}