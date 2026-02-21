-- RLS 정책

-- 길드 멤버십 확인 함수
CREATE OR REPLACE FUNCTION is_guild_member(check_guild_id UUID, check_user_id TEXT)
RETURNS BOOLEAN AS $$
  SELECT EXISTS(
    SELECT 1 FROM guild_members
    WHERE guild_id = check_guild_id
    AND discord_user_id = check_user_id
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- 길드 관리자 확인 함수
CREATE OR REPLACE FUNCTION is_guild_admin(check_guild_id UUID, check_user_id TEXT)
RETURNS BOOLEAN AS $$
  SELECT EXISTS(
    SELECT 1 FROM guild_members
    WHERE guild_id = check_guild_id
    AND discord_user_id = check_user_id
    AND role IN ('owner', 'admin')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- RLS 활성화
ALTER TABLE guilds ENABLE ROW LEVEL SECURITY;
ALTER TABLE bosses ENABLE ROW LEVEL SECURITY;
ALTER TABLE guild_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE boss_kills ENABLE ROW LEVEL SECURITY;

-- guilds 정책
CREATE POLICY "guilds_select" ON guilds
  FOR SELECT USING (
    is_guild_member(id, current_setting('app.current_user_id', true))
  );

-- bosses 정책 (Realtime을 위해 SELECT는 공개)
CREATE POLICY "bosses_select" ON bosses
  FOR SELECT USING (true);

CREATE POLICY "bosses_insert" ON bosses
  FOR INSERT WITH CHECK (
    is_guild_admin(guild_id, current_setting('app.current_user_id', true))
  );

CREATE POLICY "bosses_update" ON bosses
  FOR UPDATE USING (
    is_guild_member(guild_id, current_setting('app.current_user_id', true))
  );

CREATE POLICY "bosses_delete" ON bosses
  FOR DELETE USING (
    is_guild_admin(guild_id, current_setting('app.current_user_id', true))
  );

-- guild_members 정책
CREATE POLICY "guild_members_select" ON guild_members
  FOR SELECT USING (
    is_guild_member(guild_id, current_setting('app.current_user_id', true))
  );

-- participants 정책
CREATE POLICY "participants_select" ON participants
  FOR SELECT USING (
    is_guild_member(guild_id, current_setting('app.current_user_id', true))
  );

CREATE POLICY "participants_update" ON participants
  FOR UPDATE USING (
    is_guild_admin(guild_id, current_setting('app.current_user_id', true))
  );

-- boss_kills 정책
CREATE POLICY "boss_kills_select" ON boss_kills
  FOR SELECT USING (
    is_guild_member(guild_id, current_setting('app.current_user_id', true))
  );

CREATE POLICY "boss_kills_insert" ON boss_kills
  FOR INSERT WITH CHECK (
    is_guild_member(guild_id, current_setting('app.current_user_id', true))
  );

-- Realtime 활성화
ALTER PUBLICATION supabase_realtime ADD TABLE bosses;
