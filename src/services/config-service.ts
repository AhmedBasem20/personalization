import { createHash } from "node:crypto";
import type { SiteConfig } from "../types/index.js";
import { getConfig } from "../config/store.js";

export interface ConfigResult {
  config: SiteConfig;
  etag: string;
}

function computeEtag(config: SiteConfig): string {
  const hash = createHash("sha256")
    .update(JSON.stringify(config))
    .digest("hex")
    .slice(0, 16);
  return `"${hash}"`;
}

export function lookupConfig(siteId: string): ConfigResult | null {
  const config = getConfig(siteId);
  if (!config) return null;

  return {
    config,
    etag: computeEtag(config),
  };
}
