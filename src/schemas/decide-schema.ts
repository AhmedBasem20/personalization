export const decideBodySchema = {
  type: "object" as const,
  required: ["siteId", "visitor", "consent"],
  properties: {
    siteId: { type: "string" as const },
    url: { type: "string" as const },
    visitor: {
      type: "object" as const,
      required: ["visitorId", "country", "language", "deviceType", "referrerDomain", "returning", "traits"],
      properties: {
        visitorId: { type: "string" as const },
        country: { type: ["string", "null"] as const },
        language: { type: ["string", "null"] as const },
        deviceType: { type: ["string", "null"] as const },
        referrerDomain: { type: ["string", "null"] as const },
        returning: { type: "boolean" as const },
        traits: { type: "object" as const },
      },
    },
    consent: {
      type: "object" as const,
      required: ["marketing", "analytics"],
      properties: {
        marketing: { type: "boolean" as const },
        analytics: { type: "boolean" as const },
      },
    },
  },
};

export const decideResponseSchema = {
  type: "object" as const,
  properties: {
    variantId: { type: "string" as const },
    headline: { type: "string" as const },
    flags: { type: "object" as const },
    configVersion: { type: "string" as const },
    matchedRuleId: { type: ["string", "null"] as const },
  },
};
