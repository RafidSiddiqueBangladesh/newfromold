import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, AudioWaveform, Bot, BrainCircuit, Camera, Clapperboard, Command, DatabaseZap, Eye, Fingerprint, MessageSquare, Radar, Radio, Share2, ShieldCheck, Sparkles, TrendingUp, Video } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  CapabilityGrid,
  ChannelBars,
  featureBadges,
  GlassPanel,
  kpis,
  MartechShell,
  MetricCard,
  NeuralChart,
  SectionTitle,
  segments,
} from "@/components/MartechShell";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <MartechShell
      eyebrow="AI-first brand intelligence OS"
      title="Multimodal growth intelligence for modern teams."
      subtitle="A billion-dollar-grade MarTech command center combining content generation, campaign simulation, audience prediction, influencer matching, and real-time optimization."
    >
      {/* Hero Call to Action Section */}
      <GlassPanel className="group relative overflow-hidden border-2 border-neon-cyan/30 bg-gradient-to-br from-glass via-glass-strong to-glass hover:scale-[1.02] transition-all duration-700 animate-fade-in-up">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 via-transparent to-neon-violet/10 animate-pulse-glow"></div>
        <div className="relative z-10 text-center py-12 px-6">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet shadow-[var(--shadow-neon)] motion-safe-float">
            <Sparkles className="h-10 w-10 text-white" />
          </div>
          <h2 className="font-display text-3xl font-black leading-tight sm:text-4xl lg:text-5xl mb-4 neon-text">
            Ready to Transform Your Brand Intelligence?
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8 leading-relaxed">
            Join thousands of marketers using AI-powered tools to predict trends, generate content, and optimize campaigns in real-time.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link to="/auth">
              <Button size="xl" className="bg-gradient-to-r from-neon-cyan to-neon-lime hover:from-neon-lime hover:to-neon-cyan text-black font-bold shadow-[var(--shadow-neon)] hover:shadow-[var(--shadow-neon-strong)] transition-all duration-300 animate-shimmer">
                <Sparkles className="mr-2 h-5 w-5" />
                Get Started Free
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="outline" size="xl" className="border-2 border-neon-violet bg-glass hover:bg-glass-strong text-neon-violet hover:text-white font-bold glow-ring">
                Sign In to Dashboard
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-neon-rose/20 blur-2xl motion-safe-float"></div>
        <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full bg-neon-lime/20 blur-2xl motion-safe-float"></div>
      </GlassPanel>

      {/* Hero Stats Section */}
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key performance indicators">
        {kpis.map((kpi, index) => (
          <MetricCard key={kpi.label} {...kpi} delay={index * 100} />
        ))}
      </section>

      {/* Main Dashboard Grid */}
      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <GlassPanel className="group hover:scale-[1.02] transition-transform duration-500">
          <SectionTitle icon={TrendingUp} caption="Campaign forecasting" title="Predictive brand simulation" />
          <NeuralChart />
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-neon-cyan animate-pulse"></div>
            Live data streaming
          </div>
        </GlassPanel>
        <GlassPanel className="group hover:scale-[1.02] transition-transform duration-500">
          <SectionTitle icon={Activity} caption="Real-time spend" title="Optimization channels" />
          <ChannelBars />
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total budget</span>
              <span className="font-semibold">$250K</span>
            </div>
            <div className="h-2 rounded-full bg-glass-strong">
              <div className="h-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-violet w-3/4 transition-all duration-1000"></div>
            </div>
          </div>
        </GlassPanel>
      </section>

      {/* Content Generation Section */}
      <GlassPanel className="group hover:scale-[1.01] transition-transform duration-700">
        <SectionTitle icon={Sparkles} caption="Multimodal engine" title="Generate every campaign asset from one prompt" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Video, title: "Video content", desc: "AI-generated video ads with voiceover", color: "text-neon-cyan" },
            { icon: Camera, title: "Visual assets", desc: "High-converting images and graphics", color: "text-neon-lime" },
            { icon: AudioWaveform, title: "Audio tracks", desc: "Custom music and sound design", color: "text-neon-rose" },
            { icon: Clapperboard, title: "Story scripts", desc: "Compelling narratives for campaigns", color: "text-neon-violet" },
            { icon: MessageSquare, title: "Copy writing", desc: "Persuasive text for all channels", color: "text-neon-cyan" },
            { icon: Share2, title: "Social posts", desc: "Ready-to-publish content packages", color: "text-neon-lime" },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group/item rounded-2xl border border-glass-border bg-glass p-4 transition-all duration-300 hover:-translate-y-2 hover:bg-glass-strong hover:shadow-[var(--shadow-neon)]"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Icon className={`mb-3 h-6 w-6 ${item.color} transition-transform group-hover/item:scale-110`} />
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </GlassPanel>

      <section className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <GlassPanel className="group hover:scale-[1.01] transition-transform duration-500">
          <SectionTitle icon={BrainCircuit} caption="Audience AI" title="Behavior clusters" />
          <div className="space-y-3">
            {segments.slice(0, 3).map((segment, index) => (
              <div
                key={segment.name}
                className="group/segment rounded-2xl border border-glass-border bg-glass p-4 transition-all hover:-translate-y-1 hover:bg-glass-strong hover:shadow-[var(--shadow-glass)]"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold group-hover/segment:text-neon-cyan transition-colors">{segment.name}</p>
                    <p className="text-sm text-muted-foreground">{segment.signal}</p>
                  </div>
                  <strong className="text-neon-lime group-hover/segment:scale-110 transition-transform">{segment.intent}%</strong>
                </div>
                <div className="mt-3 h-1 rounded-full bg-glass-strong">
                  <div
                    className="h-1 rounded-full bg-gradient-to-r from-neon-cyan to-neon-lime transition-all duration-1000"
                    style={{ width: `${segment.intent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="group hover:scale-[1.01] transition-transform duration-500">
          <SectionTitle icon={Radar} caption="Advanced systems" title="Secure collaboration and data fabric" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featureBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.text}
                  className="group/badge rounded-2xl border border-glass-border bg-glass p-4 transition-all hover:-translate-y-1 hover:bg-glass-strong hover:shadow-[var(--shadow-glass)] hover:border-neon-cyan/50"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="mb-3 h-5 w-5 text-neon-cyan group-hover/badge:text-neon-lime transition-colors group-hover/badge:scale-110 transition-transform" />
                  <p className="text-sm font-semibold group-hover/badge:text-foreground transition-colors">{badge.text}</p>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      </section>

      <GlassPanel className="group hover:scale-[1.01] transition-transform duration-700">
        <SectionTitle icon={Bot} caption="Command center" title="AI assistant, live rooms, and secure login" />
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            { icon: Eye, title: "Face recognition", body: "Webcam-first biometric entry with confidence scoring.", color: "hover:text-neon-cyan" },
            { icon: Video, title: "WebRTC rooms", body: "Group calls, 1:1 rooms, screen share, and recording-ready UX.", color: "hover:text-neon-lime" },
            { icon: Command, title: "AI assistant", body: "Natural language commands for campaign management and insights.", color: "hover:text-neon-rose" },
            { icon: ShieldCheck, title: "Role security", body: "Admin, Marketer, and Analyst dashboard boundaries.", color: "hover:text-neon-violet" },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group/item rounded-[1.4rem] border border-glass-border bg-glass p-5 transition-all hover:-translate-y-2 hover:bg-glass-strong hover:shadow-[var(--shadow-neon)] hover:border-neon-cyan/30"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Icon className={`mb-4 h-6 w-6 text-neon-lime group-hover/item:text-neon-cyan ${item.color} transition-all group-hover/item:scale-110`} />
                <h2 className="text-lg font-black group-hover/item:text-neon-cyan transition-colors">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground group-hover/item:text-foreground/80 transition-colors">{item.body}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-6 rounded-[1.5rem] border border-glass-border bg-glass p-4 text-sm leading-6 text-muted-foreground">
          <Fingerprint className="mr-2 inline h-4 w-4 text-neon-cyan" />
          This prototype visualizes the full platform surface; production AI, auth, mediasoup, WebSockets, and API integrations would be powered by secure backend services.
          <div className="mt-3 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-neon-cyan animate-pulse"></div>
            <span className="text-xs">System online</span>
          </div>
        </div>
      </GlassPanel>
    </MartechShell>
  );
}
