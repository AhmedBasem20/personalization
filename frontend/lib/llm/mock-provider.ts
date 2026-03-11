import type {
  HeadlineResult,
  LLMProvider,
  ToolDefinition,
  ToolCall,
} from "./types";

const TEMPLATES_A = [
  (claims: string[]) => `${claims[0]} — Start Today`,
  (claims: string[]) => `Why wait? ${claims[0]}`,
  (claims: string[]) => `The smarter choice: ${claims[0]}`,
  (claims: string[]) => `Unlock the future — ${claims[0]}`,
];

const TEMPLATES_B = [
  (claims: string[]) => `Discover: ${claims[0]}`,
  (claims: string[]) =>
    claims.length > 1
      ? `${claims[0]} + ${claims[1]}`
      : `${claims[0]} — no compromises`,
  (claims: string[]) => `What if you could? ${claims[0]}`,
  (claims: string[]) => `Trusted by thousands: ${claims[0]}`,
];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MockProvider implements LLMProvider {
  async generate(
    _prompt: string,
    tools: ToolDefinition[]
  ): Promise<HeadlineResult & { toolCalls: ToolCall[] }> {
    const latency = 500 + Math.random() * 300;
    await delay(latency);

    // Step 1: Model decides to call the getApprovedClaims tool
    const claimsTool = tools.find((t) => t.name === "getApprovedClaims");
    if (!claimsTool) {
      throw new Error("Required tool 'getApprovedClaims' not provided");
    }

    const allowedClaims = claimsTool.execute();
    const toolCalls: ToolCall[] = [
      { toolName: "getApprovedClaims", result: allowedClaims },
    ];

    // Step 2: Model generates headlines using the claims from the tool
    const count = Math.min(
      1 + Math.floor(Math.random() * 2),
      allowedClaims.length
    );
    const shuffled = [...allowedClaims].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, count);

    const claimTexts = picked.map((c) => c.text);
    const templateA =
      TEMPLATES_A[Math.floor(Math.random() * TEMPLATES_A.length)];
    const templateB =
      TEMPLATES_B[Math.floor(Math.random() * TEMPLATES_B.length)];
    const headline1 = templateA(claimTexts);
    const headline2 = templateB(claimTexts);

    // ~15% chance of returning an invalid claim ID to demo validation
    const shouldInject = Math.random() < 0.15;
    const usedClaimIds = picked.map((c) => c.id);
    if (shouldInject) {
      usedClaimIds.push("invalid-claim-xyz");
    }

    return {
      headline1,
      headline2,
      usedClaimIds,
      provider: "mock",
      toolCalls,
    };
  }
}
