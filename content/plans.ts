export const plans = [
  { name: "Старт", price: 5900, volume: 1_500, note: "≈ 300 диалогов · 1 канал" },
  { name: "Продажи", price: 11900, volume: 4_000, note: "≈ 800 диалогов · до 3 каналов" },
  { name: "Команда", price: 24900, volume: 10_000, note: "≈ 2 000 диалогов · до 5 каналов" },
] as const;

export function formatAmount(amount: number) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatPlanPrice(price: number) {
  return formatAmount(price) + " ₽";
}
