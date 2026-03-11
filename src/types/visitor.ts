export interface Consent {
  marketing: boolean;
  analytics: boolean;
}

export interface VisitorContext {
  visitorId: string;
  country: string | null;
  language: string | null;
  deviceType: string | null;
  referrerDomain: string | null;
  returning: boolean;
  traits: Record<string, string>;
}

/** Fields safe to use when marketing consent is not granted */
export type SafeVisitorFields = Pick<
  VisitorContext,
  "country" | "language" | "deviceType" | "referrerDomain"
>;
