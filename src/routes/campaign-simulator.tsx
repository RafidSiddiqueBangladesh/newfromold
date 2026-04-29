import { createFileRoute } from "@tanstack/react-router";
import { Activity, Gauge, Sparkles, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ChannelBars, GlassPanel, MartechShell, NeuralChart, SectionTitle } from "@/components/MartechShell";

export const Route = createFileRoute("/campaign-simulator")({
  component: CampaignSimulator,
});

function CampaignSimulator() {
  return (
    <MartechShell eyebrow="Brand simulation engine" title="Forecast every campaign before launch." subtitle="Input a product story and Auralith simulates reach, engagement, conversion probability, creator fit, and budget curves across every channel.">
      <div className="grid gap-4 xl:grid-cols-[1fr_0.8fr]">
        <GlassPanel>
          <SectionTitle icon={Sparkles} caption="Prompt to forecast" title="Campaign idea simulator" />
          <div className="rounded-[1.5rem] border border-glass-border bg-glass p-4">
            <p className="text-sm text-muted-foreground">Launch a premium skincare serum with AI-personalized routines for Gen Z creators in urban markets.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Reach", "18.7M"],
                ["Engagement", "8.9%"],
                ["Conversion", "13.2%"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-glass-strong p-4">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="mt-2 text-2xl font-black text-neon-cyan">{value}</p>
                </div>
              ))}
            </div>
            <Button className="mt-5" variant="hero"><Gauge className="h-4 w-4" /> Run simulation</Button>
          </div>
          <div className="mt-5"><NeuralChart /></div>
        </GlassPanel>
        <GlassPanel>
          <SectionTitle icon={TrendingUp} caption="Budget optimizer" title="Predicted lift by channel" />
          <ChannelBars />
          <div className="mt-6 rounded-[1.25rem] border border-glass-border bg-glass p-4">
            <div className="mb-2 flex items-center gap-2 text-neon-lime"><Activity className="h-4 w-4" /> Recommendation</div>
            <p className="text-sm leading-6 text-muted-foreground">Increase creator whitelisting by 22% and reduce broad awareness spend after day three if CPM exceeds the control threshold.</p>
          </div>
        </GlassPanel>
      </div>
    </MartechShell>
  );
}
