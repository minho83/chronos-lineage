-- 참여자(포인트) 테이블
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guild_id UUID NOT NULL REFERENCES guilds(id) ON DELETE CASCADE,
  discord_user_id TEXT NOT NULL,
  user_name TEXT NOT NULL,
  points INTEGER DEFAULT 0,
  kill_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(guild_id, discord_user_id)
);

CREATE INDEX idx_participants_guild ON participants(guild_id);
CREATE INDEX idx_participants_points ON participants(guild_id, points DESC);

CREATE TRIGGER participants_updated_at
  BEFORE UPDATE ON participants
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
