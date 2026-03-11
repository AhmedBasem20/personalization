import type { MatcherOp } from "../types/index.js";

/**
 * Resolve a dot-path (e.g. "traits.plan") on an object.
 */
export function resolvePath(
  obj: Record<string, unknown>,
  path: string,
): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc !== null && acc !== undefined && typeof acc === "object") {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

/**
 * Match a resolved field value against an expected value using the given op.
 */
export function match(
  op: MatcherOp,
  fieldValue: unknown,
  expected: string | string[] | boolean,
): boolean {
  switch (op) {
    case "eq":
      return fieldValue === expected;

    case "neq":
      return fieldValue !== expected;

    case "in": {
      if (!Array.isArray(expected)) return false;
      return expected.includes(fieldValue as string);
    }

    case "regex": {
      if (typeof expected !== "string" || typeof fieldValue !== "string")
        return false;
      return new RegExp(expected).test(fieldValue);
    }

    default:
      return false;
  }
}
