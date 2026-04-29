import { Link, useLocation } from "@tanstack/react-router";
import {
  Activity,
  AudioWaveform,
  Bot,
  BrainCircuit,
  Camera,
  Clapperboard,
  Command,
  Eye,
  Fingerprint,
  Gauge,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Radar,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  WandSparkles,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const navItems = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Simulator", path: "/campaign-simulator", icon: Gauge },
  { label: "Audience", path: "/audience-insights", icon: BrainCircuit },
  { label: "Influencers", path: "/influencer-marketplace", icon: Users },
  { label: "Studio", path: "/content-studio", icon: WandSparkles },
  { label: "Live Monitor", path: "/live-campaign-monitor", icon: Activity },
] as const;

export const kpis = [
  { label: "Predicted reach", value: "48.2M", delta: "+18.4%", tone: "text-neon-cyan" },
  { label: "Conversion probability", value: "12.8%", delta: "+3.1%", tone: "text-neon-lime" },
  { label: "Creator trust index", value: "91", delta: "+7 pts", tone: "text-neon-rose" },
  { label: "Optimization lift", value: "$1.9M", delta: "+24.6%", tone: "text-neon-violet" },
];

export const channels = [
  { name: "TikTok Spark", spend: "$82K", lift: 42, color: "bg-neon-cyan" },
  { name: "Meta Advantage", spend: "$116K", lift: 67, color: "bg-neon-rose" },
  { name: "YouTube Shorts", spend: "$64K", lift: 51, color: "bg-neon-lime" },
  { name: "Creator whitelisting", spend: "$39K", lift: 74, color: "bg-neon-violet" },
];

export const segments = [
  { name: "Urban tastemakers", intent: 88, size: "8.4M", signal: "High creator affinity" },
  { name: "Value switchers", intent: 62, size: "12.1M", signal: "Promo-sensitive" },
  { name: "Premium loyalists", intent: 79, size: "3.9M", signal: "Low churn risk" },
  { name: "Gen Z explorers", intent: 93, size: "15.7M", signal: "Short-form native" },
];

export const creators = [
  { name: "Mina Vale", niche: "Beauty futurism", overlap: "86%", trust: "94", er: "7.8%" },
  { name: "Kai Orbit", niche: "Culture tech", overlap: "74%", trust: "89", er: "6.1%" },
  { name: "Sora Lane", niche: "Lifestyle systems", overlap: "91%", trust: "96", er: "8.4%" },
];

export function MartechShell({ children, eyebrow, title, subtitle }: { children: ReactNode; eyebrow: string; title: string; subtitle: string }) {
  const location = useLocation();

  return (
    <main className="aurora-field scanline relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute left-[8%] top-[8%] h-64 w-64 rounded-full bg-neon-cyan/20 blur-3xl motion-safe-float" />
        <div className="absolute right-[6%] top-[16%] h-80 w-80 rounded-full bg-neon-rose/16 blur-3xl motion-safe-float" />
        <div className="absolute bottom-[6%] left-[32%] h-72 w-72 rounded-full bg-neon-violet/16 blur-3xl motion-safe-float" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1540px] flex-col gap-4 p-3 sm:p-4 lg:flex-row lg:p-6">
        <aside className="liquid-glass z-20 flex items-center justify-between rounded-[1.75rem] p-3 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-24 lg:flex-col lg:py-5">
          <Link to="/" className="group flex items-center gap-3 lg:flex-col" aria-label="Auralith home">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--shadow-neon)] transition-transform group-hover:scale-105">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="hidden text-xs font-bold uppercase tracking-normal text-muted-foreground sm:inline lg:[writing-mode:vertical-rl]">Auralith</span>
          </Link>

          <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Primary navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "group relative grid h-11 min-w-11 place-items-center rounded-2xl text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-glass-strong hover:text-foreground lg:min-w-0",
                    active && "bg-primary text-primary-foreground shadow-[var(--shadow-neon)]",
                  )}
                  aria-label={item.label}
                >
                  <Icon className="h-5 w-5" />
                  <span className="pointer-events-none absolute left-14 z-30 hidden rounded-xl border border-glass-border bg-popover px-3 py-2 text-xs font-semibold text-popover-foreground opacity-0 shadow-[var(--shadow-glass)] backdrop-blur-xl transition-opacity group-hover:opacity-100 lg:block">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden flex-col gap-2 lg:flex">
            <button className="grid h-11 w-11 place-items-center rounded-2xl border border-glass-border bg-glass text-neon-lime transition-all hover:-translate-y-0.5 hover:bg-glass-strong" aria-label="Face ID secured">
              <Fingerprint className="h-5 w-5" />
            </button>
            <button className="grid h-11 w-11 place-items-center rounded-2xl border border-glass-border bg-glass text-neon-cyan transition-all hover:-translate-y-0.5 hover:bg-glass-strong" aria-label="Voice command">
              <AudioWaveform className="h-5 w-5" />
            </button>
          </div>
        </aside>

        <section className="z-10 flex min-w-0 flex-1 flex-col gap-4">
          <header className="liquid-glass rounded-[2rem] p-4 sm:p-5">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="max-w-4xl">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-muted-foreground">
                  <span className="rounded-full border border-glass-border bg-glass px-3 py-1 text-neon-cyan">{eyebrow}</span>
                  <span className="rounded-full border border-glass-border bg-glass px-3 py-1">Role: Admin / Marketer / Analyst</span>
                </div>
                <h1 className="font-display text-4xl font-black leading-[0.95] tracking-normal sm:text-6xl lg:text-7xl">
                  {title} <span className="neon-text">AI command layer</span>
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{subtitle}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row xl:flex-col">
                <Button variant="hero" size="xl">
                  <Command className="h-4 w-4" /> Generate campaign
                </Button>
                <Button variant="glass" size="xl">
                  <Video className="h-4 w-4" /> Start collab room
                </Button>
                <Link to="/auth">
                  <Button variant="outline" size="xl" className="border-glass-border bg-glass hover:bg-glass-strong">
                    Sign In / Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </header>

          {children}
        </section>
      </div>

      <AIAssistant />
    </main>
  );
}

export function GlassPanel({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("liquid-glass rounded-[1.75rem] p-4 sm:p-5", className)}>{children}</section>;
}

export function SectionTitle({ icon: Icon, title, caption }: { icon: typeof Sparkles; title: string; caption: string }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-neon-cyan">
          <Icon className="h-4 w-4" /> {caption}
        </div>
        <h2 className="text-2xl font-black tracking-normal text-foreground">{title}</h2>
      </div>
    </div>
  );
}

export function MetricCard({ label, value, delta, tone, delay = 0 }: { label: string; value: string; delta: string; tone: string; delay?: number }) {
  return (
    <div
      className="rounded-[1.5rem] border border-glass-border bg-glass p-4 shadow-[var(--shadow-glass)] transition-all duration-300 hover:-translate-y-1 hover:bg-glass-strong hover:shadow-[var(--shadow-neon)] animate-in fade-in slide-in-from-bottom-4"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <strong className="text-3xl font-black tracking-normal">{value}</strong>
        <span className={cn("rounded-full bg-glass-strong px-2.5 py-1 text-xs font-bold", tone)}>{delta}</span>
      </div>
    </div>
  );
}

export function NeuralChart() {
  const points = [35, 54, 48, 72, 64, 82, 77, 91, 86, 96];
  const line = points.map((p, i) => `${(i / (points.length - 1)) * 100},${100 - p}`).join(" ");
  return (
    <div className="relative h-72 overflow-hidden rounded-[1.5rem] border border-glass-border bg-surface-float p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--glass-strong),transparent_55%)]" />
      <svg className="relative h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Campaign forecast line chart">
        <defs>
          <linearGradient id="lineGlow" x1="0" x2="1" y1="0" y2="0">
            <stop stopColor="var(--neon-cyan)" />
            <stop offset="0.55" stopColor="var(--neon-violet)" />
            <stop offset="1" stopColor="var(--neon-rose)" />
          </linearGradient>
        </defs>
        {[20, 40, 60, 80].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="var(--glass-border)" strokeWidth="0.35" />)}
        <polyline points={line} fill="none" stroke="url(#lineGlow)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
        <polyline points={`0,100 ${line} 100,100`} fill="url(#lineGlow)" opacity="0.12" />
      </svg>
      <div className="absolute bottom-5 left-5 rounded-2xl border border-glass-border bg-glass px-4 py-3 backdrop-blur-xl">
        <p className="text-xs text-muted-foreground">7-day forecast confidence</p>
        <p className="text-2xl font-black text-neon-lime">94.2%</p>
      </div>
    </div>
  );
}

export function ChannelBars() {
  return (
    <div className="space-y-4">
      {channels.map((channel) => (
        <div key={channel.name}>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-semibold">{channel.name}</span>
            <span className="text-muted-foreground">{channel.spend}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-muted">
            <div className={cn("h-full rounded-full shadow-[var(--shadow-neon)]", channel.color)} style={{ width: `${channel.lift}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CapabilityGrid() {
  const caps = [
    { icon: Megaphone, title: "Text", body: "Ads, captions, landing pages, long-form blogs." },
    { icon: Camera, title: "Image", body: "AI creative variants with brand color locks." },
    { icon: Clapperboard, title: "Video", body: "Short-form clips, hooks, scenes, and edits." },
    { icon: AudioWaveform, title: "Voice", body: "Narration, sonic identity, and voice prompts." },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {caps.map((cap) => {
        const Icon = cap.icon;
        return (
          <div key={cap.title} className="rounded-[1.4rem] border border-glass-border bg-glass p-4 transition-all hover:-translate-y-1 hover:bg-glass-strong">
            <Icon className="mb-4 h-6 w-6 text-neon-cyan" />
            <h3 className="text-lg font-black">{cap.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{cap.body}</p>
          </div>
        );
      })}
    </div>
  );
}

function AIAssistant() {
  return (
    <div className="fixed bottom-4 right-4 z-30 hidden w-80 rounded-[1.5rem] border border-glass-border bg-popover/80 p-3 shadow-[var(--shadow-glass)] backdrop-blur-2xl lg:block">
      <div className="mb-3 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--shadow-neon)]">
          <Bot className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-black">Auri assistant</p>
          <p className="text-xs text-neon-lime">Live optimization active</p>
        </div>
      </div>
      <div className="rounded-2xl bg-glass p-3 text-sm leading-6 text-muted-foreground">
        Shift 18% of Meta budget to creator whitelisting; predicted CPA drops by <span className="font-bold text-neon-cyan">14.7%</span>.
      </div>
    </div>
  );
}

export const featureBadges = [
  { icon: ShieldCheck, text: "JWT + encrypted data" },
  { icon: Eye, text: "Face recognition login" },
  { icon: Share2, text: "Live Figma-style presence" },
  { icon: Radar, text: "Facebook Ads ingestion" },
  { icon: MessageSquare, text: "CRM connector hub" },
  { icon: Zap, text: "WebRTC rooms" },
];
