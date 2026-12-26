export const setupPrice = 40_000;

export const plans = [
  { name: "Старт", price: 5900, artwork: "start", volume: 1_500, channels: 1, useCase: "Для сайта или одного мессенджера" },
  { name: "Продажи", price: 11900, artwork: "sales", volume: 4_000, channels: 3, useCase: "Для заявок с сайта и из мессенджеров" },
  { name: "Команда", price: 24900, artwork: "team", volume: 10_000, channels: 5, useCase: "Для большого потока обращений" },
].map((plan) => ({
  ...plan,
  note: plan.channels === 1 ? "1 канал" : `до ${plan.channels} каналов`,
}));

export function formatAmount(amount: number) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}

export function formatPlanPrice(price: number) {
  return formatAmount(price) + "\u00a0₽";
}
