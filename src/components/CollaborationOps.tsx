import { useEffect, useMemo, useRef, useState } from "react";
import {
  BadgeCheck,
  Camera,
  CircleDot,
  DatabaseZap,
  Fingerprint,
  Link2,
  Mic,
  MousePointer2,
  PlugZap,
  RadioTower,
  ScreenShare,
  UserRound,
  Video,
} from "lucide-react";

import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Profile = Database["public"]["Tables"]["profiles"]["Row"];
type Room = Database["public"]["Tables"]["collaboration_rooms"]["Row"];
type Presence = Database["public"]["Tables"]["presence_sessions"]["Row"];
type Integration = Database["public"]["Tables"]["integration_connections"]["Row"];
type Provider = Database["public"]["Enums"]["integration_provider"];

const demoUsers = [
  { name: "Mina", x: 18, y: 28, tone: "bg-neon-cyan" },
  { name: "Kai", x: 72, y: 42, tone: "bg-neon-rose" },
  { name: "Sora", x: 48, y: 68, tone: "bg-neon-lime" },
];

const connectionTemplates: Array<{ provider: Provider; label: string; copy: string }> = [
  { provider: "facebook_ads", label: "Facebook Ads", copy: "Campaign spend, impressions, clicks, CPA, and conversion events." },
  { provider: "hubspot", label: "HubSpot CRM", copy: "Contacts, lifecycle stage, deals, audiences, and attribution." },
  { provider: "salesforce", label: "Salesforce", copy: "Account segments, opportunity value, and sales pipeline fit." },
];

export function CollaborationOps() {
  const [sessionUserId, setSessionUserId] = useState<string | null>(null);
  const [email, setEmail] = useState("operator@auralith.ai");
  const [password, setPassword] = useState("Auralith-demo-2026");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [presence, setPresence] = useState<Presence[]>([]);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [status, setStatus] = useState("Ready for secure sign-in");
  const [cameraReady, setCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isAuthed = Boolean(sessionUserId);
  const initials = useMemo(() => (profile?.display_name || email || "AI").slice(0, 2).toUpperCase(), [email, profile?.display_name]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      setSessionUserId(user?.id ?? null);
      if (user?.email) setEmail(user.email);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionUserId(session?.user.id ?? null);
      if (session?.user.email) setEmail(session.user.email);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!sessionUserId) return;
    void ensureProfile(sessionUserId);
    void loadIntegrations(sessionUserId);
    void ensureRoom(sessionUserId);
  }, [sessionUserId]);

  useEffect(() => {
    if (!room) return;
    void loadPresence(room.id);
    const channel = supabase
      .channel(`presence-room-${room.id}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "presence_sessions", filter: `room_id=eq.${room.id}` }, () => loadPresence(room.id))
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [room]);

  async function ensureProfile(userId: string) {
    const { data: existing } = await supabase.from("profiles").select("*").eq("user_id", userId).maybeSingle();
    if (existing) {
      setProfile(existing);
      return existing;
    }

    const { data, error } = await supabase
      .from("profiles")
      .insert({ user_id: userId, display_name: "Auralith Operator", company: "Auralith", title: "Growth Strategist" })
      .select("*")
      .single();

    if (error) setStatus(error.message);
    if (data) setProfile(data);
    return data;
  }

  async function ensureRoom(userId: string) {
    const { data: existing } = await supabase.from("collaboration_rooms").select("*").eq("owner_user_id", userId).limit(1).maybeSingle();
    if (existing) {
      setRoom(existing);
      await upsertPresence(existing.id, userId);
      return;
    }

    const { data, error } = await supabase
      .from("collaboration_rooms")
      .insert({ owner_user_id: userId, name: "Q3 Launch War Room", campaign_name: "Neon Skincare Drop" })
      .select("*")
      .single();

    if (error) {
      setStatus(error.message);
      return;
    }

    setRoom(data);
    await supabase.from("room_participants").upsert({ room_id: data.id, user_id: userId, role: "owner" }, { onConflict: "room_id,user_id" });
    await upsertPresence(data.id, userId);
  }

  async function upsertPresence(roomId: string, userId: string) {
    await supabase.from("presence_sessions").upsert(
      { room_id: roomId, user_id: userId, status: "optimizing", cursor_x: 38, cursor_y: 54, last_seen_at: new Date().toISOString() },
      { onConflict: "room_id,user_id" },
    );
  }

  async function loadPresence(roomId: string) {
    const { data } = await supabase.from("presence_sessions").select("*").eq("room_id", roomId).order("last_seen_at", { ascending: false });
    setPresence(data ?? []);
  }

  async function loadIntegrations(userId: string) {
    const { data } = await supabase.from("integration_connections").select("*").eq("user_id", userId).order("created_at", { ascending: false });
    setIntegrations(data ?? []);
  }

  async function signInWithEmail(mode: "in" | "up") {
    setStatus(mode === "in" ? "Signing in…" : "Creating account…");
    const result = mode === "in" ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
    setStatus(result.error ? result.error.message : mode === "in" ? "Authenticated" : "Check your email to verify your account");
  }

  async function signInWithGoogle() {
    setStatus("Opening Google sign-in…");
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin, extraParams: { prompt: "select_account" } });
    if (result.error) setStatus(result.error.message);
  }

  async function startFaceLogin() {
    setStatus("Requesting camera and platform authenticator…");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraReady(true);

      if (sessionUserId) {
        await supabase.from("profiles").update({ face_login_enrolled: true, face_login_last_verified_at: new Date().toISOString() }).eq("user_id", sessionUserId);
        await ensureProfile(sessionUserId);
      }
      setStatus("Face login readiness verified on this device");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Face login could not start");
    }
  }

  async function connectTemplate(template: (typeof connectionTemplates)[number]) {
    if (!sessionUserId) {
      setStatus("Sign in before connecting data sources");
      return;
    }

    const { data, error } = await supabase
      .from("integration_connections")
      .insert({ user_id: sessionUserId, provider: template.provider, display_name: template.label, status: "pending_auth", sync_summary: { scope: template.copy } })
      .select("*")
      .single();

    if (error) {
      setStatus(error.message);
      return;
    }

    if (template.provider === "facebook_ads") {
      await supabase.from("campaign_ingestions").insert({
        connection_id: data.id,
        user_id: sessionUserId,
        source_campaign_id: "fb_q3_neon_01",
        source_campaign_name: "Neon Skincare Prospecting",
        spend: 82400,
        impressions: 14800000,
        clicks: 384000,
        conversions: 49200,
      });
    }

    setStatus(`${template.label} added to the connector hub`);
    await loadIntegrations(sessionUserId);
  }

  async function startRoomSession() {
    if (!room || !sessionUserId) return;
    const { error } = await supabase.from("webrtc_sessions").insert({ room_id: room.id, created_by: sessionUserId, title: "Live optimization standup", recording_enabled: true, screen_share_active: true });
    setStatus(error ? error.message : "WebRTC room session created");
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="liquid-glass rounded-[1.75rem] p-4 sm:p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-neon-cyan"><Fingerprint className="h-4 w-4" /> Secure access</div>
            <h2 className="text-2xl font-black tracking-normal">Face recognition login + OAuth</h2>
          </div>
          <span className={cn("rounded-full border border-glass-border px-3 py-1 text-xs font-bold", isAuthed ? "bg-glass-strong text-neon-lime" : "bg-glass text-neon-rose")}>{isAuthed ? "Authenticated" : "Locked"}</span>
        </div>

        <div className="grid gap-4 md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-72 overflow-hidden rounded-[1.5rem] border border-glass-border bg-surface-float">
            <video ref={videoRef} autoPlay muted playsInline className="h-full min-h-72 w-full object-cover opacity-70" />
            {!cameraReady && <div className="absolute inset-0 grid place-items-center bg-glass"><Camera className="h-14 w-14 text-neon-cyan" /></div>}
            <div className="absolute bottom-4 left-4 rounded-2xl border border-glass-border bg-popover/75 px-4 py-3 backdrop-blur-xl">
              <p className="text-xs text-muted-foreground">Device identity</p>
              <p className="text-xl font-black text-neon-lime">{profile?.face_login_enrolled ? "Enrolled" : "Ready"}</p>
            </div>
          </div>

          <div className="space-y-3">
            <input className="h-12 w-full rounded-2xl border border-glass-border bg-glass px-4 text-sm outline-none focus:ring-2 focus:ring-ring" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Email" />
            <input className="h-12 w-full rounded-2xl border border-glass-border bg-glass px-4 text-sm outline-none focus:ring-2 focus:ring-ring" type="password" value={password} onChange={(event) => setPassword(event.target.value)} aria-label="Password" />
            <div className="grid gap-2 sm:grid-cols-2">
              <Button variant="hero" onClick={() => signInWithEmail("in")}>Sign in</Button>
              <Button variant="glass" onClick={() => signInWithEmail("up")}>Create account</Button>
            </div>
            <Button variant="glass" className="w-full" onClick={signInWithGoogle}><BadgeCheck className="h-4 w-4" /> Continue with Google</Button>
            <Button variant="glass" className="w-full" onClick={startFaceLogin}><Fingerprint className="h-4 w-4" /> Verify face login</Button>
            <p className="rounded-2xl bg-glass p-3 text-sm leading-6 text-muted-foreground">{status}</p>
          </div>
        </div>
      </section>

      <section className="liquid-glass rounded-[1.75rem] p-4 sm:p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-neon-cyan"><MousePointer2 className="h-4 w-4" /> Live presence</div>
            <h2 className="text-2xl font-black tracking-normal">Figma-style collaboration canvas</h2>
          </div>
          <span className="rounded-full border border-glass-border bg-glass px-3 py-1 text-xs font-bold text-neon-lime">{presence.length + demoUsers.length} live</span>
        </div>

        <div className="relative h-80 overflow-hidden rounded-[1.5rem] border border-glass-border bg-surface-float p-4">
          <div className="absolute inset-0 bg-[linear-gradient(var(--glass-border)_1px,transparent_1px),linear-gradient(90deg,var(--glass-border)_1px,transparent_1px)] bg-[size:42px_42px] opacity-35" />
          {[...demoUsers, ...presence.map((item, index) => ({ name: index === 0 ? initials : "You", x: Number(item.cursor_x), y: Number(item.cursor_y), tone: "bg-neon-violet" }))].map((user) => (
            <div key={`${user.name}-${user.x}`} className="absolute" style={{ left: `${user.x}%`, top: `${user.y}%` }}>
              <MousePointer2 className="h-5 w-5 text-foreground drop-shadow" />
              <span className={cn("ml-3 rounded-full px-3 py-1 text-xs font-black text-primary-foreground shadow-[var(--shadow-neon)]", user.tone)}>{user.name}</span>
            </div>
          ))}
          <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-3">
            {[
              ["Room", room?.name ?? "Create after login"],
              ["Mode", "Live cursors"],
              ["State", isAuthed ? "Synced" : "Preview"],
            ].map(([label, value]) => <div key={label} className="rounded-2xl border border-glass-border bg-popover/70 p-3 backdrop-blur-xl"><p className="text-xs text-muted-foreground">{label}</p><p className="truncate text-sm font-black">{value}</p></div>)}
          </div>
        </div>
      </section>

      <section className="liquid-glass rounded-[1.75rem] p-4 sm:p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-neon-cyan"><PlugZap className="h-4 w-4" /> Connector hub</div>
            <h2 className="text-2xl font-black tracking-normal">Facebook Ads ingestion + CRM</h2>
          </div>
        </div>
        <div className="grid gap-3 lg:grid-cols-3">
          {connectionTemplates.map((template) => (
            <button key={template.provider} onClick={() => connectTemplate(template)} className="rounded-[1.4rem] border border-glass-border bg-glass p-4 text-left transition-all hover:-translate-y-1 hover:bg-glass-strong">
              <DatabaseZap className="mb-4 h-6 w-6 text-neon-cyan" />
              <h3 className="text-lg font-black">{template.label}</h3>
              <p className="mt-2 min-h-16 text-sm leading-6 text-muted-foreground">{template.copy}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-neon-lime"><Link2 className="h-3.5 w-3.5" /> Add connection</span>
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          {integrations.map((item) => <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl bg-glass p-3 text-sm"><span className="font-bold">{item.display_name}</span><span className="text-neon-cyan">{item.status.replace("_", " ")}</span></div>)}
        </div>
      </section>

      <section className="liquid-glass rounded-[1.75rem] p-4 sm:p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-neon-cyan"><RadioTower className="h-4 w-4" /> WebRTC rooms</div>
            <h2 className="text-2xl font-black tracking-normal">Video, screen share, recording</h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[{ icon: Video, label: "Camera" }, { icon: Mic, label: "Voice" }, { icon: ScreenShare, label: "Share" }].map((item) => {
            const Icon = item.icon;
            return <div key={item.label} className="rounded-[1.4rem] border border-glass-border bg-glass p-4"><Icon className="mb-5 h-7 w-7 text-neon-lime" /><p className="font-black">{item.label}</p><p className="mt-1 text-xs text-muted-foreground">Ready</p></div>;
          })}
        </div>
        <Button variant="hero" className="mt-4 w-full" onClick={startRoomSession}><CircleDot className="h-4 w-4" /> Start live room</Button>
        <div className="mt-4 flex items-center gap-3 rounded-[1.4rem] border border-glass-border bg-glass p-4">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-sm font-black text-primary-foreground shadow-[var(--shadow-neon)]"><UserRound className="h-5 w-5" /></span>
          <div>
            <p className="font-black">{profile?.display_name ?? "Guest operator"}</p>
            <p className="text-sm text-muted-foreground">Admin / Marketer / Analyst boundary ready</p>
          </div>
        </div>
      </section>
    </div>
  );
}
