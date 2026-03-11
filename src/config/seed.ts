import type { SiteConfig } from "../types/index.js";
import { setConfig } from "./store.js";

const siteAbc: SiteConfig = {
  siteId: "site-abc",
  configVersion: "v1",
  rules: [
    {
      id: "rule-de",
      priority: 1,
      conditions: [{ field: "country", op: "eq", value: "DE" }],
      outcome: {
        variantId: "variant-de",
        headline: "Willkommen! Sonderangebot",
        flags: { showBanner: true, locale: "de" },
      },
    },
    {
      id: "rule-returning",
      priority: 2,
      conditions: [{ field: "returning", op: "eq", value: true }],
      outcome: {
        variantId: "variant-returning",
        headline: "Welcome back!",
        flags: { showLoyaltyBadge: true },
      },
    },
  ],
  fallback: {
    variantId: "variant-default",
    headline: "Welcome",
  },
};

const siteXyz: SiteConfig = {
  siteId: "site-xyz",
  configVersion: "v1",
  rules: [
    {
      id: "rule-mobile",
      priority: 1,
      conditions: [{ field: "deviceType", op: "eq", value: "mobile" }],
      outcome: {
        variantId: "variant-mobile",
        headline: "On the go? We've got you.",
      },
    },
  ],
  fallback: {
    variantId: "variant-default",
    headline: "Welcome",
  },
};

export function seedConfigs(): void {
  setConfig(siteAbc);
  setConfig(siteXyz);
}
