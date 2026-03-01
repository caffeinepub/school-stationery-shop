import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ProductId = string;
export interface CartItem {
    name: string;
    productId: ProductId;
    quantity: bigint;
    price: number;
    totalPrice: number;
}
export interface Product {
    id: string;
    stockQuantity: bigint;
    imageFile: string;
    name: string;
    description: string;
    category: string;
    price: number;
}
export interface CheckoutResponse {
    total: number;
    isCompleted: boolean;
    orderId: string;
    items: Array<CartItem>;
}
export interface backendInterface {
    checkout(cart: Array<CartItem>): Promise<{
        __kind__: "ok";
        ok: CheckoutResponse;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
}
