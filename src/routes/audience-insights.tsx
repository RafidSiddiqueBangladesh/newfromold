import { createFileRoute } from "@tanstack/react-router";
import { BrainCircuit, MousePointerClick, Radar, Users } from "lucide-react";

import { GlassPanel, MartechShell, SectionTitle, segments } from "@/components/MartechShell";

export const Route = createFileRoute("/audience-insights")({
  component: AudienceInsights,
});

function AudienceInsights() {
  return (
    <MartechShell eyebrow="Audience intelligence AI" title="Dynamic segments that predict behavior." subtitle="Cluster audiences by intent, creator affinity, churn risk, and purchase probability with always-on behavioral signals.">
      <div className="grid gap-4 xl:grid-cols-[1fr_0.7fr]">
        <GlassPanel>
          <SectionTitle icon={BrainCircuit} caption="Live clusters" title="Audience segment matrix" />
          <div className="grid gap-3 sm:grid-cols-2">
            {segments.map((segment) => (
              <div key={segment.name} className="rounded-[1.4rem] border border-glass-border bg-glass p-4 transition-all hover:-translate-y-1 hover:bg-glass-strong">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black">{segment.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{segment.signal}</p>
                  </div>
                  <span className="rounded-full bg-glass-strong px-3 py-1 text-xs font-bold text-neon-lime">{segment.size}</span>
                </div>
                <div className="mt-5 h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-neon-cyan shadow-[var(--shadow-neon)]" style={{ width: `${segment.intent}%` }} /></div>
                <p className="mt-2 text-xs text-muted-foreground">Purchase intent {segment.intent}%</p>
              </div>
            ))}
          </div>
        </GlassPanel>
        <GlassPanel>
          <SectionTitle icon={Radar} caption="Predictive model" title="Behavior forecast" />
          <div className="grid gap-3">
            {[{ icon: MousePointerClick, label: "Click", value: "71%" }, { icon: Users, label: "Buy", value: "26%" }, { icon: BrainCircuit, label: "Churn", value: "4.8%" }].map((item) => {
              const Icon = item.icon;
              return <div key={item.label} className="flex items-center justify-between rounded-2xl bg-glass p-4"><span className="flex items-center gap-3 font-semibold"><Icon className="h-5 w-5 text-neon-cyan" />{item.label}</span><strong className="text-2xl text-neon-lime">{item.value}</strong></div>;
            })}
          </div>
        </GlassPanel>
      </div>
    </MartechShell>
  );
}
