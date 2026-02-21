-- 보스 테이블
CREATE TABLE bosses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guild_id UUID NOT NULL REFERENCES guilds(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  interval_minutes INTEGER NOT NULL,
  last_kill_at TIMESTAMPTZ,
  next_spawn_at TIMESTAMPTZ,
  alert_channel_id TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(guild_id, name)
);

CREATE INDEX idx_bosses_guild ON bosses(guild_id);
CREATE INDEX idx_bosses_next_spawn ON bosses(next_spawn_at);
CREATE INDEX idx_bosses_active ON bosses(guild_id, is_active);
