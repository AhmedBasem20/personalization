import type { DecideResponse } from "@/lib/types";

interface VariantCardProps {
  result: DecideResponse;
  className?: string;
}

export function VariantCard({ result, className = "" }: VariantCardProps) {
  const flags = Object.entries(result.flags);

  return (
    <div
      className={`rounded-xl border border-white/10 bg-surface-light p-8 ${className}`}
    >
      <h2 className="font-serif text-3xl md:text-4xl text-offwhite leading-tight mb-6">
        {result.headline || "No headline"}
      </h2>
      <div className="flex flex-wrap gap-3 text-xs font-mono">
        <span className="px-3 py-1.5 rounded-full bg-gold/10 text-gold border border-gold/20">
          variant: {result.variantId}
        </span>
        <span className="px-3 py-1.5 rounded-full bg-white/5 text-muted border border-white/10">
          rule: {result.matchedRuleId ?? "fallback"}
        </span>
        <span className="px-3 py-1.5 rounded-full bg-white/5 text-muted border border-white/10">
          config: {result.configVersion}
        </span>
        {flags.map(([key, val]) => (
          <span
            key={key}
            className="px-3 py-1.5 rounded-full bg-white/5 text-muted border border-white/10"
          >
            {key}: {String(val)}
          </span>
        ))}
      </div>
    </div>
  );
}
