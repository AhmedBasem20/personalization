import type { DecideRequest, DecideResponse, SiteConfig } from "./types";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3000";

export async function decide(body: DecideRequest): Promise<DecideResponse> {
  const res = await fetch(`${BACKEND_URL}/decide`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Backend /decide failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getConfig(siteId: string): Promise<SiteConfig> {
  const res = await fetch(`${BACKEND_URL}/config/${siteId}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(
      `Backend /config/${siteId} failed: ${res.status} ${res.statusText}`
    );
  }
  return res.json();
}
