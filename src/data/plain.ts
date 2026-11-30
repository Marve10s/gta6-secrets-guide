import plainJson from "./plain.json";

export type Plain = { title: string; steps: string[] };

export const plain: Record<string, Plain> = plainJson;
