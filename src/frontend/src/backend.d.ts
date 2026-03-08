import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LoveLetter {
    id: bigint;
    title: string;
    message: string;
}
export interface GiftBox {
    id: bigint;
    name: string;
    loveLetterId: bigint;
}
export interface backendInterface {
    getAllGiftBoxes(): Promise<Array<GiftBox>>;
    getAllLoveLetters(): Promise<Array<LoveLetter>>;
    getGiftBoxById(id: bigint): Promise<GiftBox>;
    getLoveLetterById(id: bigint): Promise<LoveLetter>;
}
