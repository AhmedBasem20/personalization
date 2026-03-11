export interface AllowedClaim {
  id: string;
  text: string;
}

export interface HeadlineResult {
  headline1: string;
  headline2: string;
  usedClaimIds: string[];
  provider: string;
}

export interface ToolDefinition {
  name: string;
  description: string;
  execute: () => AllowedClaim[];
}

export interface ToolCall {
  toolName: string;
  result: AllowedClaim[];
}

export interface LLMProvider {
  generate(
    prompt: string,
    tools: ToolDefinition[]
  ): Promise<HeadlineResult & { toolCalls: ToolCall[] }>;
}

export const ALLOWED_CLAIMS: AllowedClaim[] = [
  { id: "fast", text: "Build AI apps 10x faster" },
  { id: "nocode", text: "No coding required" },
  { id: "free-shipping", text: "Free shipping on all orders" },
  { id: "money-back", text: "30-day money-back guarantee" },
  { id: "eco-friendly", text: "Sustainably sourced materials" },
];

export const claimsTool: ToolDefinition = {
  name: "getApprovedClaims",
  description:
    "Returns the list of approved marketing claims that may be used in headlines",
  execute: () => ALLOWED_CLAIMS,
};
