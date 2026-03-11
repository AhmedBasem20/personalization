"use client";

import { useState } from "react";

interface HeadlineResult {
  headline1: string;
  headline2: string;
  usedClaimIds: string[];
  provider: string;
}

export function HeadlineGenerator() {
  const [context, setContext] = useState("");
  const [result, setResult] = useState<HeadlineResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context: context || undefined }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data: HeadlineResult = await res.json();
      setResult(data);
    } catch {
      setError("Failed to generate headlines. Check console for details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-white/10 bg-surface-light p-6">
      <h3 className="font-serif text-xl text-offwhite mb-4">
        LLM Copy Assistant
      </h3>
      <p className="text-sm text-muted mb-4">
        Generate constrained headlines using allowed marketing claims. Invalid
        claims are automatically validated, retried, and replaced with
        fallbacks.
      </p>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="Optional context (e.g. 'summer sale')"
          className="flex-1 bg-surface border border-white/10 rounded-lg px-4 py-2.5 text-sm text-offwhite placeholder:text-muted/50 focus:outline-none focus:border-gold/40 transition-colors"
        />
        <button
          onClick={generate}
          disabled={loading}
          className="px-5 py-2.5 bg-gold text-surface font-medium text-sm rounded-lg hover:bg-gold-dim transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
        >
          {loading ? "Generating…" : "Generate Headlines"}
        </button>
      </div>

      {error && (
        <div className="text-error text-sm mb-4 p-3 rounded-lg bg-error/10 border border-error/20">
          {error}
        </div>
      )}

      {result && (
        <div className="animate-fade-in space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg border border-gold/20 bg-gold/5 p-5">
              <div className="text-xs font-mono text-gold/60 mb-2">
                headline1
              </div>
              <div className="font-serif text-xl text-offwhite leading-snug">
                {result.headline1}
              </div>
            </div>
            <div className="rounded-lg border border-gold/20 bg-gold/5 p-5">
              <div className="text-xs font-mono text-gold/60 mb-2">
                headline2
              </div>
              <div className="font-serif text-xl text-offwhite leading-snug">
                {result.headline2}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="text-muted">claims:</span>
            {result.usedClaimIds.map((id) => (
              <span
                key={id}
                className="px-2 py-1 rounded bg-gold/10 text-gold border border-gold/20"
              >
                {id}
              </span>
            ))}
            <span className="px-2 py-1 rounded bg-white/5 text-muted border border-white/10 ml-auto">
              provider: {result.provider}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
