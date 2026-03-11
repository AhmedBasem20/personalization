export const configParamsSchema = {
  type: "object" as const,
  properties: {
    siteId: { type: "string" as const },
  },
  required: ["siteId"],
};

export const configResponseSchema = {
  type: "object" as const,
  properties: {
    siteId: { type: "string" as const },
    rules: { type: "array" as const },
    fallback: { type: "object" as const },
  },
};
