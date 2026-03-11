type LogLevel = "call" | "tool-call" | "validation-fail" | "retry" | "fallback" | "success";

export function llmLog(level: LogLevel, message: string, data?: unknown) {
  const prefix = `[LLM:${level}]`;
  if (data !== undefined) {
    console.log(prefix, message, data);
  } else {
    console.log(prefix, message);
  }
}
