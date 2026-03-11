import type { AllowedClaim, HeadlineResult } from "./types";
import { ALLOWED_CLAIMS, claimsTool } from "./types";
import { MockProvider } from "./mock-provider";
import { llmLog } from "./logger";

const provider = new MockProvider();

function validate(
  result: HeadlineResult,
  allowedClaims: AllowedClaim[]
): boolean {
  const validIds = new Set(allowedClaims.map((c) => c.id));
  return result.usedClaimIds.every((id) => validIds.has(id));
}

function buildFallback(allowedClaims: AllowedClaim[]): HeadlineResult {
  const claim = allowedClaims[0];
  const second = allowedClaims[1] ?? claim;
  return {
    headline1: claim.text,
    headline2: second.text,
    usedClaimIds: [claim.id, second.id].filter((v, i, a) => a.indexOf(v) === i),
    provider: "fallback",
  };
}

export async function generateHeadline(
  context?: string
): Promise<HeadlineResult> {
  const claims = ALLOWED_CLAIMS;
  const prompt = context
    ? `Generate a compelling headline using allowed marketing claims. Context: ${context}`
    : "Generate a compelling headline using allowed marketing claims.";

  llmLog("call", "Requesting headline generation", { provider: "mock", context });

  let result = await provider.generate(prompt, [claimsTool]);

  llmLog("tool-call", "Model called getApprovedClaims tool", {
    claimsReturned: result.toolCalls.map((tc) => tc.toolName),
  });

  if (!validate(result, claims)) {
    llmLog("validation-fail", "Invalid claim IDs in response", {
      usedClaimIds: result.usedClaimIds,
    });
    llmLog("retry", "Retrying generation (attempt 2)");
    result = await provider.generate(prompt, [claimsTool]);

    if (!validate(result, claims)) {
      llmLog("validation-fail", "Retry also returned invalid claims", {
        usedClaimIds: result.usedClaimIds,
      });
      llmLog("fallback", "Using fallback headline");
      return buildFallback(claims);
    }
  }

  llmLog("success", "Headlines generated successfully", {
    headline1: result.headline1,
    headline2: result.headline2,
    usedClaimIds: result.usedClaimIds,
  });

  return result;
}
