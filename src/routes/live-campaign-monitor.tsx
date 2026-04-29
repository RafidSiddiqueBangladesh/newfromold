import { createFileRoute } from "@tanstack/react-router";
import { MonitorUp, Radio, ScreenShare, Video, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CollaborationOps } from "@/components/CollaborationOps";
import { ChannelBars, GlassPanel, MartechShell, NeuralChart, SectionTitle } from "@/components/MartechShell";

export const Route = createFileRoute("/live-campaign-monitor")({
  component: LiveCampaignMonitor,
});

function LiveCampaignMonitor() {
  return (
    <MartechShell eyebrow="Real-time campaign optimization" title="Live operations room for growth teams." subtitle="Monitor spend, creative fatigue, collaborator presence, video rooms, screen sharing, recording, and AI optimization suggestions in real time.">
      <div className="grid gap-4 xl:grid-cols-[1fr_0.75fr]">
        <GlassPanel>
          <SectionTitle icon={Radio} caption="Live telemetry" title="Campaign pulse" />
          <NeuralChart />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {["WebRTC rooms", "Screen sharing", "Recording"].map((item) => <div key={item} className="rounded-2xl bg-glass p-4 text-sm font-semibold text-neon-cyan">{item}</div>)}
          </div>
        </GlassPanel>
        <GlassPanel>
          <SectionTitle icon={Zap} caption="Auto-optimization" title="AI actions" />
          <ChannelBars />
          <div className="mt-6 flex flex-col gap-3">
            <Button variant="hero"><MonitorUp className="h-4 w-4" /> Apply budget shift</Button>
            <Button variant="glass"><Video className="h-4 w-4" /> Open group room</Button>
            <Button variant="glass"><ScreenShare className="h-4 w-4" /> Share war room</Button>
          </div>
        </GlassPanel>
      </div>
      <CollaborationOps />
    </MartechShell>
  );
}
