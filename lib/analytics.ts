export const marketingEvents = [
  "hero_signup_click", "trial_signup_click", "character_switch", "demo_scenario_switch",
  "pricing_signup_click", "final_signup_click", "custom_solution_click", "chat_open",
] as const;
export type MarketingEvent = typeof marketingEvents[number];

export function trackMarketingEvent(event: MarketingEvent) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("seylon:marketing", { detail: { event } }));
}
