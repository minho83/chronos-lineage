-- 보스 킬 기록 테이블
CREATE TABLE boss_kills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  boss_id UUID NOT NULL REFERENCES bosses(id) ON DELETE CASCADE,
  guild_id UUID NOT NULL REFERENCES guilds(id) ON DELETE CASCADE,
  killed_by UUID REFERENCES participants(id),
  killed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  participant_ids UUID[] DEFAULT '{}',
  points_awarded INTEGER DEFAULT 1,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_boss_kills_guild ON boss_kills(guild_id);
CREATE INDEX idx_boss_kills_boss ON boss_kills(boss_id);
CREATE INDEX idx_boss_kills_time ON boss_kills(killed_at DESC);
