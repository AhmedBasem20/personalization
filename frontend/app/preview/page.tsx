"use client";

import { useState, useEffect, useCallback } from "react";
import { VariantCard } from "@/components/variant-card";
import {
  VisitorProfileSelector,
  PROFILES,
} from "@/components/visitor-profile-selector";
import { HeadlineGenerator } from "@/components/headline-generator";
import type { DecideResponse, VisitorContext, Consent } from "@/lib/types";

export default function PreviewPage() {
  const [selected, setSelected] = useState(0);
  const [visitor, setVisitor] = useState<VisitorContext>(PROFILES[0].visitor);
  const [consent, setConsent] = useState<Consent>(PROFILES[0].consent);
  const [result, setResult] = useState<DecideResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSelect(index: number) {
    setSelected(index);
    setVisitor(PROFILES[index].visitor);
    setConsent(PROFILES[index].consent);
  }

  const fetchDecision = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:3000/decide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId: "site-abc",
          visitor,
          consent,
        }),
      });
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data: DecideResponse = await res.json();
      setResult(data);
    } catch {
      setError("Failed to fetch decision. Is the backend running?");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, [visitor, consent]);

  useEffect(() => {
    fetchDecision();
  }, [fetchDecision]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="animate-fade-in-up">
        <p className="text-sm font-mono text-gold mb-3 tracking-wider uppercase">
          Interactive Preview
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-offwhite leading-tight mb-4">
          Admin Preview Panel
        </h1>
        <p className="text-lg text-muted mb-10 max-w-xl">
          Select a visitor profile or tweak rule values to see which variant the
          decisioning engine returns.
        </p>
      </div>

      <div className="space-y-8">
        <div className="animate-fade-in-up delay-100">
          <h2 className="font-serif text-lg text-offwhite mb-4">
            Visitor Profiles
          </h2>
          <VisitorProfileSelector
            selected={selected}
            onSelect={handleSelect}
            visitor={visitor}
            consent={consent}
            onVisitorChange={setVisitor}
            onConsentChange={setConsent}
          />
        </div>

        <div className="animate-fade-in-up delay-200">
          <h2 className="font-serif text-lg text-offwhite mb-4">
            Decision Result
          </h2>
          {loading ? (
            <div className="rounded-xl border border-white/10 bg-surface-light p-8 text-center">
              <div className="text-muted animate-pulse">
                Evaluating rules…
              </div>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-error/20 bg-error/5 p-6">
              <p className="text-error text-sm">{error}</p>
            </div>
          ) : result ? (
            <VariantCard result={result} className="animate-fade-in" />
          ) : null}
        </div>

        <div className="animate-fade-in-up delay-300">
          <HeadlineGenerator />
        </div>
      </div>
    </div>
  );
}
