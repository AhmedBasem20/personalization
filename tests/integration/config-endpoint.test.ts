import { describe, it, expect, beforeAll, afterAll } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../../src/app.js";

let app: FastifyInstance;

beforeAll(async () => {
  app = await buildApp();
});

afterAll(async () => {
  await app.close();
});

describe("GET /config/:siteId", () => {
  it("returns config with ETag and Cache-Control headers", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/config/site-abc",
    });

    expect(res.statusCode).toBe(200);
    expect(res.headers["etag"]).toBeDefined();
    expect(res.headers["etag"]).toMatch(/^"[a-f0-9]{16}"$/);
    expect(res.headers["cache-control"]).toBe(
      "public, max-age=60, stale-while-revalidate=300",
    );

    const body = res.json();
    expect(body.siteId).toBe("site-abc");
    expect(body.configVersion).toBe("v1");
    expect(body.rules).toHaveLength(2);
    expect(body.fallback.variantId).toBe("variant-default");
  });

  it("returns 304 for matching If-None-Match", async () => {
    const first = await app.inject({
      method: "GET",
      url: "/config/site-abc",
    });
    const etag = first.headers["etag"] as string;

    const second = await app.inject({
      method: "GET",
      url: "/config/site-abc",
      headers: { "if-none-match": etag },
    });

    expect(second.statusCode).toBe(304);
  });

  it("returns 404 for unknown siteId", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/config/site-unknown",
    });

    expect(res.statusCode).toBe(404);
    expect(res.json().error).toBe("Site not found");
  });
});
