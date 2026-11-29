export interface BuyerResponse {
    id: string;
    name: string;
    phoneNumber: string | null;
    address: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface CreateBuyerPayload {
    name: string;
    phoneNumber?: string;
    address?: string;
}

export interface UpdateBuyerPayload {
    name: string;
    phoneNumber?: string | null;
    address?: string | null;
}

export interface Buyer {
    id: string;
    name: string;
    defaultChannel?: string;
    phone?: string;
}