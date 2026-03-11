import { decide } from "@/lib/api-client";
import { VariantCard } from "@/components/variant-card";
import type { DecideResponse } from "@/lib/types";

export default async function HomePage() {
  let result: DecideResponse | null = null;
  let error: string | null = null;

  try {
    result = await decide({
      siteId: "site-abc",
      visitor: {
        visitorId: "v-landing",
        country: "DE",
        language: "de",
        deviceType: "desktop",
        referrerDomain: null,
        returning: false,
        traits: {},
      },
      consent: { marketing: true, analytics: true },
    });
  } catch {
    error = "Backend unavailable — make sure the Fastify server is running on port 3000.";
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="animate-fade-in-up">
        <p className="text-sm font-mono text-gold mb-3 tracking-wider uppercase">
          Server-Side Rendered
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-offwhite leading-tight mb-4">
          Decisioning Engine
        </h1>
        <p className="text-lg text-muted mb-12 max-w-xl">
          Real-time variant selection powered by visitor context, consent-aware
          rules, and priority-based matching.
        </p>
      </div>

      {error ? (
        <div className="animate-fade-in-up delay-200 rounded-xl border border-error/20 bg-error/5 p-6">
          <p className="text-error font-medium mb-1">Connection Error</p>
          <p className="text-sm text-muted">{error}</p>
        </div>
      ) : result ? (
        <div className="space-y-8 animate-fade-in-up delay-200">
          <div>
            <p className="text-sm text-muted mb-3">
              Result for a German desktop visitor (site-abc):
            </p>
            <VariantCard result={result} />
          </div>

          <div className="rounded-xl border border-white/10 bg-surface-light p-6">
            <h3 className="font-serif text-lg text-offwhite mb-3">
              How it works
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted">
              <li>
                The visitor profile is sent to{" "}
                <code className="font-mono text-gold/80">POST /decide</code>
              </li>
              <li>
                The consent filter removes fields if marketing consent is denied
              </li>
              <li>Rules are evaluated by priority until one matches</li>
              <li>The matching variant (or fallback) is returned</li>
            </ol>
          </div>
        </div>
      ) : null}
    </div>
  );
}
