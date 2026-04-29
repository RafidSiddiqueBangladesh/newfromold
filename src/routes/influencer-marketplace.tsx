import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, HeartHandshake, Sparkles, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { creators, GlassPanel, MartechShell, SectionTitle } from "@/components/MartechShell";

export const Route = createFileRoute("/influencer-marketplace")({
  component: InfluencerMarketplace,
});

function InfluencerMarketplace() {
  return (
    <MartechShell eyebrow="Influencer matching engine" title="Creator matches with authenticity scoring." subtitle="Match creators using audience overlap, trust score, fraud detection, engagement authenticity, and content resonance.">
      <GlassPanel>
        <SectionTitle icon={HeartHandshake} caption="Creator graph" title="AI-ranked marketplace" />
        <div className="grid gap-4 lg:grid-cols-3">
          {creators.map((creator, index) => (
            <article key={creator.name} className="rounded-[1.6rem] border border-glass-border bg-glass p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-glass-strong">
              <div className="mb-5 flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-3xl bg-primary/20 text-xl font-black text-neon-cyan shadow-[var(--shadow-neon)]">{index + 1}</div>
                <div><h2 className="text-xl font-black">{creator.name}</h2><p className="text-sm text-muted-foreground">{creator.niche}</p></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[ ["Overlap", creator.overlap], ["Trust", creator.trust], ["ER", creator.er] ].map(([label, value]) => <div key={label} className="rounded-2xl bg-glass-strong p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 font-black text-neon-lime">{value}</p></div>)}
              </div>
              <Button className="mt-5 w-full" variant="glass"><BadgeCheck className="h-4 w-4" /> Invite creator</Button>
            </article>
          ))}
        </div>
      </GlassPanel>
      <GlassPanel className="mt-4">
        <SectionTitle icon={Users} caption="Audience overlap" title="Creator-to-segment resonance heatmap" />
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
          {Array.from({ length: 72 }).map((_, i) => <div key={i} className="aspect-square rounded-lg border border-glass-border bg-neon-cyan/20" style={{ opacity: 0.2 + ((i * 13) % 70) / 100 }} />)}
        </div>
      </GlassPanel>
    </MartechShell>
  );
}
