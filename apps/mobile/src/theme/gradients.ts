import type { HubColor } from "@ricochet/shared";

export type GradientStops = readonly [string, string];

export const hubGradients: Record<HubColor, GradientStops> = {
  coral: ["#ff9a76", "#ef4f7f"],
  mint: ["#5eead4", "#0f9f8f"],
  amber: ["#ffd36e", "#f9822b"],
  sky: ["#7dd3fc", "#5b66f0"],
};

export const accentGradient: GradientStops = ["#ff8a5c", "#e5537a"];
export const violetGradient: GradientStops = ["#a78bfa", "#6d4ee6"];
