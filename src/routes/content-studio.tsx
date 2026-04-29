import { createFileRoute } from "@tanstack/react-router";
import { AudioWaveform, Clapperboard, Image, Palette, PenLine, WandSparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CapabilityGrid, GlassPanel, MartechShell, SectionTitle } from "@/components/MartechShell";

export const Route = createFileRoute("/content-studio")({
  component: ContentStudio,
});

function ContentStudio() {
  return (
    <MartechShell eyebrow="Multimodal content engine" title="Generate brand-consistent creative in every format." subtitle="A single studio for text, image, video, voice, brand tone, logo systems, color governance, and AI campaign assembly.">
      <GlassPanel>
        <SectionTitle icon={WandSparkles} caption="Creative studio" title="Multimodal generation console" />
        <CapabilityGrid />
      </GlassPanel>
      <div className="mt-4 grid gap-4 xl:grid-cols-[0.8fr_1fr]">
        <GlassPanel>
          <SectionTitle icon={Palette} caption="Brand system" title="Consistency controls" />
          <div className="space-y-3">
            {["Tone: cinematic, precise, premium", "Colors: cyan / rose / lime accents", "Logo lockup: adaptive monochrome", "Compliance: claims + regulated terms"].map((item) => <div key={item} className="rounded-2xl bg-glass p-4 text-sm text-muted-foreground">{item}</div>)}
          </div>
        </GlassPanel>
        <GlassPanel>
          <SectionTitle icon={PenLine} caption="Auto campaign" title="Prompt-generated launch pack" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[{ icon: Image, text: "12 image variants" }, { icon: Clapperboard, text: "6 short-form scripts" }, { icon: AudioWaveform, text: "3 voiceover reads" }, { icon: PenLine, text: "24 ad captions" }].map((item) => { const Icon = item.icon; return <div key={item.text} className="rounded-2xl bg-glass p-4"><Icon className="mb-3 h-5 w-5 text-neon-cyan" /><p className="font-semibold">{item.text}</p></div>; })}
          </div>
          <Button className="mt-5" variant="hero"><WandSparkles className="h-4 w-4" /> Generate launch pack</Button>
        </GlassPanel>
      </div>
    </MartechShell>
  );
}
