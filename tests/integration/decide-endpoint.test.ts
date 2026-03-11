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

const baseVisitor = {
  visitorId: "v-1",
  country: "US",
  language: "en",
  deviceType: "desktop",
  referrerDomain: null,
  returning: false,
  traits: {},
};

describe("POST /decide", () => {
  it("applies country=DE rule correctly", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/decide",
      payload: {
        siteId: "site-abc",
        visitor: { ...baseVisitor, country: "DE" },
        consent: { marketing: true, analytics: true },
      },
    });

    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.variantId).toBe("variant-de");
    expect(body.headline).toBe("Willkommen! Sonderangebot");
    expect(body.flags).toEqual({ showBanner: true, locale: "de" });
    expect(body.configVersion).toBe("v1");
    expect(body.matchedRuleId).toBe("rule-de");
  });

  it("ignores returning+visitorId when marketing=false → fallback", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/decide",
      payload: {
        siteId: "site-abc",
        visitor: {
          ...baseVisitor,
          visitorId: "abc",
          returning: true,
        },
        consent: { marketing: false, analytics: true },
      },
    });

    expect(res.statusCode).toBe(200);
    const body = res.json();
    // "returning" is not a safe field, so rule-returning is skipped
    expect(body.variantId).toBe("variant-default");
    expect(body.headline).toBe("Welcome");
    expect(body.flags).toEqual({});
    expect(body.matchedRuleId).toBeNull();
  });

  it("safe-field rules still work with marketing=false", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/decide",
      payload: {
        siteId: "site-abc",
        visitor: { ...baseVisitor, country: "DE", returning: true },
        consent: { marketing: false, analytics: true },
      },
    });

    expect(res.statusCode).toBe(200);
    const body = res.json();
    // country is a safe field, so rule-de still matches
    expect(body.variantId).toBe("variant-de");
    expect(body.matchedRuleId).toBe("rule-de");
  });

  it("returns fallback when no rules match", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/decide",
      payload: {
        siteId: "site-abc",
        visitor: baseVisitor,
        consent: { marketing: true, analytics: true },
      },
    });

    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.variantId).toBe("variant-default");
    expect(body.matchedRuleId).toBeNull();
  });

  it("returns 404 for unknown siteId", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/decide",
      payload: {
        siteId: "site-unknown",
        visitor: baseVisitor,
        consent: { marketing: true, analytics: true },
      },
    });

    expect(res.statusCode).toBe(404);
  });

  it("applies mobile rule for site-xyz", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/decide",
      payload: {
        siteId: "site-xyz",
        visitor: { ...baseVisitor, deviceType: "mobile" },
        consent: { marketing: true, analytics: true },
      },
    });

    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.variantId).toBe("variant-mobile");
  });
});
