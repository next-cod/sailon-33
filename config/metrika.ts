// This is a public counter number. An absent or invalid value disables the
// integration, including the consent prompt and the additional CSP origins.
const input = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID?.trim() ?? "";
export const metrikaId = /^[1-9]\d{0,14}$/.test(input) ? Number(input) : 0;
