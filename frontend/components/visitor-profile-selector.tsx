"use client";

import type { VisitorContext, Consent, VisitorProfile } from "@/lib/types";

const PROFILES: VisitorProfile[] = [
  {
    name: "German Mobile",
    description: "First-time visitor from Germany on mobile",
    visitor: {
      visitorId: "v-demo-de",
      country: "DE",
      language: "de",
      deviceType: "mobile",
      referrerDomain: null,
      returning: false,
      traits: {},
    },
    consent: { marketing: true, analytics: true },
  },
  {
    name: "US Desktop Returning",
    description: "Returning visitor from the US on desktop",
    visitor: {
      visitorId: "v-demo-us",
      country: "US",
      language: "en",
      deviceType: "desktop",
      referrerDomain: null,
      returning: true,
      traits: {},
    },
    consent: { marketing: true, analytics: true },
  },
  {
    name: "Organic (Google)",
    description: "First-time US visitor from Google search",
    visitor: {
      visitorId: "v-demo-organic",
      country: "US",
      language: "en",
      deviceType: "desktop",
      referrerDomain: "google.com",
      returning: false,
      traits: {},
    },
    consent: { marketing: true, analytics: true },
  },
];

interface VisitorProfileSelectorProps {
  selected: number;
  onSelect: (index: number) => void;
  visitor: VisitorContext;
  consent: Consent;
  onVisitorChange: (visitor: VisitorContext) => void;
  onConsentChange: (consent: Consent) => void;
}

export function VisitorProfileSelector({
  selected,
  onSelect,
  visitor,
  consent,
  onVisitorChange,
  onConsentChange,
}: VisitorProfileSelectorProps) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PROFILES.map((profile, i) => (
          <button
            key={profile.name}
            onClick={() => onSelect(i)}
            className={`text-left rounded-xl border p-5 transition-all cursor-pointer ${
              selected === i
                ? "border-gold/50 bg-gold/5 shadow-lg shadow-gold/5"
                : "border-white/10 bg-surface-light hover:border-white/20"
            }`}
          >
            <div className="font-serif text-lg text-offwhite mb-1">
              {profile.name}
            </div>
            <div className="text-sm text-muted">{profile.description}</div>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-surface-light p-5">
        <div className="text-xs font-mono text-muted mb-4 uppercase tracking-wider">
          Tweak Rule Values
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-muted mb-1.5">Country</label>
            <input
              type="text"
              value={visitor.country ?? ""}
              onChange={(e) =>
                onVisitorChange({
                  ...visitor,
                  country: e.target.value || null,
                })
              }
              placeholder="e.g. DE, US"
              className="w-full bg-surface border border-white/10 rounded-lg px-3 py-2 text-sm text-offwhite placeholder:text-muted/50 focus:outline-none focus:border-gold/40 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">
              Device Type
            </label>
            <select
              value={visitor.deviceType ?? "desktop"}
              onChange={(e) =>
                onVisitorChange({ ...visitor, deviceType: e.target.value })
              }
              className="w-full bg-surface border border-white/10 rounded-lg px-3 py-2 text-sm text-offwhite focus:outline-none focus:border-gold/40 transition-colors"
            >
              <option value="desktop">desktop</option>
              <option value="mobile">mobile</option>
              <option value="tablet">tablet</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">
              Returning
            </label>
            <button
              onClick={() =>
                onVisitorChange({ ...visitor, returning: !visitor.returning })
              }
              className={`w-full rounded-lg px-3 py-2 text-sm border transition-colors cursor-pointer ${
                visitor.returning
                  ? "bg-gold/10 border-gold/30 text-gold"
                  : "bg-surface border-white/10 text-muted"
              }`}
            >
              {visitor.returning ? "Yes" : "No"}
            </button>
          </div>
        </div>
        <div className="mt-3">
          <label className="inline-flex items-center gap-2 text-xs text-muted cursor-pointer">
            <input
              type="checkbox"
              checked={consent.marketing}
              onChange={(e) =>
                onConsentChange({ ...consent, marketing: e.target.checked })
              }
              className="accent-gold"
            />
            marketing consent
          </label>
        </div>
      </div>
    </div>
  );
}

export { PROFILES };
