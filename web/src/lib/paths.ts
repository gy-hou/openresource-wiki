import { sitePath } from '../config/address.mjs';
export function url(path: string): string { return sitePath(path); }
