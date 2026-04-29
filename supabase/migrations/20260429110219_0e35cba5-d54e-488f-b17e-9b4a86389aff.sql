CREATE TYPE public.app_role AS ENUM ('admin', 'marketer', 'analyst', 'viewer');
CREATE TYPE public.integration_provider AS ENUM ('facebook_ads', 'hubspot', 'salesforce', 'custom_crm');
CREATE TYPE public.integration_status AS ENUM ('draft', 'pending_auth', 'connected', 'syncing', 'error', 'disabled');
CREATE TYPE public.room_role AS ENUM ('owner', 'producer', 'viewer');

CREATE TABLE public.profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  display_name text,
  avatar_url text,
  company text,
  title text,
  face_login_enrolled boolean NOT NULL DEFAULT false,
  face_login_last_verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

CREATE TABLE public.collaboration_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id uuid NOT NULL,
  name text NOT NULL,
  campaign_name text,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.room_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.collaboration_rooms(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  role public.room_role NOT NULL DEFAULT 'viewer',
  joined_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (room_id, user_id)
);

CREATE TABLE public.presence_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.collaboration_rooms(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  cursor_x numeric(6,2) NOT NULL DEFAULT 50,
  cursor_y numeric(6,2) NOT NULL DEFAULT 50,
  status text NOT NULL DEFAULT 'viewing',
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (room_id, user_id)
);

CREATE TABLE public.integration_connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  provider public.integration_provider NOT NULL,
  display_name text NOT NULL,
  status public.integration_status NOT NULL DEFAULT 'draft',
  last_sync_at timestamptz,
  sync_summary jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.campaign_ingestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  connection_id uuid NOT NULL REFERENCES public.integration_connections(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  source_campaign_id text,
  source_campaign_name text NOT NULL,
  spend numeric(12,2) NOT NULL DEFAULT 0,
  impressions bigint NOT NULL DEFAULT 0,
  clicks bigint NOT NULL DEFAULT 0,
  conversions bigint NOT NULL DEFAULT 0,
  ingested_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.webrtc_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES public.collaboration_rooms(id) ON DELETE CASCADE,
  created_by uuid NOT NULL,
  title text NOT NULL,
  recording_enabled boolean NOT NULL DEFAULT false,
  screen_share_active boolean NOT NULL DEFAULT false,
  started_at timestamptz NOT NULL DEFAULT now(),
  ended_at timestamptz
);

CREATE INDEX idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX idx_user_roles_user_role ON public.user_roles(user_id, role);
CREATE INDEX idx_room_participants_room_user ON public.room_participants(room_id, user_id);
CREATE INDEX idx_presence_sessions_room_seen ON public.presence_sessions(room_id, last_seen_at DESC);
CREATE INDEX idx_integrations_user_provider ON public.integration_connections(user_id, provider);
CREATE INDEX idx_campaign_ingestions_connection ON public.campaign_ingestions(connection_id, ingested_at DESC);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;

CREATE OR REPLACE FUNCTION public.is_room_member(_room_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.room_participants
    WHERE room_id = _room_id AND user_id = _user_id
  ) OR EXISTS (
    SELECT 1 FROM public.collaboration_rooms
    WHERE id = _room_id AND owner_user_id = _user_id
  );
$$;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_collaboration_rooms_updated_at BEFORE UPDATE ON public.collaboration_rooms FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_integration_connections_updated_at BEFORE UPDATE ON public.integration_connections FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collaboration_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.room_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.presence_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.integration_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_ingestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webrtc_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Room owners and members can view rooms" ON public.collaboration_rooms FOR SELECT TO authenticated USING (owner_user_id = auth.uid() OR public.is_room_member(id, auth.uid()));
CREATE POLICY "Users can create owned rooms" ON public.collaboration_rooms FOR INSERT TO authenticated WITH CHECK (owner_user_id = auth.uid());
CREATE POLICY "Room owners can update rooms" ON public.collaboration_rooms FOR UPDATE TO authenticated USING (owner_user_id = auth.uid()) WITH CHECK (owner_user_id = auth.uid());
CREATE POLICY "Room owners can delete rooms" ON public.collaboration_rooms FOR DELETE TO authenticated USING (owner_user_id = auth.uid());

CREATE POLICY "Room members can view participants" ON public.room_participants FOR SELECT TO authenticated USING (public.is_room_member(room_id, auth.uid()));
CREATE POLICY "Room owners can manage participants" ON public.room_participants FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM public.collaboration_rooms r WHERE r.id = room_id AND r.owner_user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM public.collaboration_rooms r WHERE r.id = room_id AND r.owner_user_id = auth.uid()));
CREATE POLICY "Users can join rooms as themselves" ON public.room_participants FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

CREATE POLICY "Room members can view presence" ON public.presence_sessions FOR SELECT TO authenticated USING (public.is_room_member(room_id, auth.uid()));
CREATE POLICY "Users can create own presence" ON public.presence_sessions FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid() AND public.is_room_member(room_id, auth.uid()));
CREATE POLICY "Users can update own presence" ON public.presence_sessions FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own presence" ON public.presence_sessions FOR DELETE TO authenticated USING (user_id = auth.uid());

CREATE POLICY "Users can manage own integrations" ON public.integration_connections FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Admins can view integrations" ON public.integration_connections FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can manage own ingestions" ON public.campaign_ingestions FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Admins can view ingestions" ON public.campaign_ingestions FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Room members can view WebRTC sessions" ON public.webrtc_sessions FOR SELECT TO authenticated USING (public.is_room_member(room_id, auth.uid()));
CREATE POLICY "Room members can create WebRTC sessions" ON public.webrtc_sessions FOR INSERT TO authenticated WITH CHECK (created_by = auth.uid() AND public.is_room_member(room_id, auth.uid()));
CREATE POLICY "Session creators can update WebRTC sessions" ON public.webrtc_sessions FOR UPDATE TO authenticated USING (created_by = auth.uid()) WITH CHECK (created_by = auth.uid());

ALTER PUBLICATION supabase_realtime ADD TABLE public.presence_sessions;
ALTER PUBLICATION supabase_realtime ADD TABLE public.room_participants;
ALTER PUBLICATION supabase_realtime ADD TABLE public.webrtc_sessions;