import type { SiteConfig } from "../types/index.js";

const store = new Map<string, SiteConfig>();

export function getConfig(siteId: string): SiteConfig | undefined {
  return store.get(siteId);
}

export function setConfig(config: SiteConfig): void {
  store.set(config.siteId, config);
}

export function getAllConfigs(): Map<string, SiteConfig> {
  return store;
}
