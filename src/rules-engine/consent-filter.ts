import type { Consent, VisitorContext, SafeVisitorFields } from "../types/index.js";

/**
 * When marketing consent is not granted, strip all fields except
 * the safe contextual ones. Rules referencing stripped fields will
 * auto-fail because those keys are structurally absent.
 */
export function applyConsentFilter(
  visitor: VisitorContext,
  consent: Consent,
): SafeVisitorFields | VisitorContext {
  if (consent.marketing) {
    return visitor;
  }

  return {
    country: visitor.country,
    language: visitor.language,
    deviceType: visitor.deviceType,
    referrerDomain: visitor.referrerDomain,
  };
}
