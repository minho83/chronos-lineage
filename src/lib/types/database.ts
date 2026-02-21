export interface Guild {
  id: string;
  discord_guild_id: string;
  name: string;
  slug: string;
  owner_discord_id: string;
  is_premium: boolean;
  settings: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface Boss {
  id: string;
  guild_id: string;
  name: string;
  interval_minutes: number;
  last_kill_at: string | null;
  next_spawn_at: string | null;
  alert_channel_id: string | null;
  is_active: boolean;
  image_url: string | null;
  created_at: string;
}

export interface GuildMember {
  guild_id: string;
  discord_user_id: string;
  user_name: string;
  role: 'owner' | 'admin' | 'member';
  joined_at: string;
}

export interface Participant {
  id: string;
  guild_id: string;
  discord_user_id: string;
  user_name: string;
  points: number;
  kill_count: number;
  created_at: string;
  updated_at: string;
}

export interface BossKill {
  id: string;
  boss_id: string;
  guild_id: string;
  killed_by: string | null;
  killed_at: string;
  participant_ids: string[];
  points_awarded: number;
  notes: string | null;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      guilds: { Row: Guild; Insert: Omit<Guild, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Guild> };
      bosses: { Row: Boss; Insert: Omit<Boss, 'id' | 'created_at'>; Update: Partial<Boss> };
      guild_members: { Row: GuildMember; Insert: Omit<GuildMember, 'joined_at'>; Update: Partial<GuildMember> };
      participants: { Row: Participant; Insert: Omit<Participant, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Participant> };
      boss_kills: { Row: BossKill; Insert: Omit<BossKill, 'id' | 'created_at'>; Update: Partial<BossKill> };
    };
  };
}
