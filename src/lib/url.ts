// Maakt een link die werkt op de testsite (met /duidelijkanders-site) én later op het echte domein.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (pad = '/') => base + (pad.startsWith('/') ? pad : '/' + pad);
