'use client';

import { useEffect, useState, useMemo } from 'react';
import { createBrowserSupabase } from '@/lib/supabase/client';
import type { Boss } from '@/lib/types/database';

export function useBossTimers(guildId: string, initialBosses: Boss[]) {
  const [bosses, setBosses] = useState<Boss[]>(initialBosses);
  const supabase = useMemo(() => createBrowserSupabase(), []);

  useEffect(() => {
    const channel = supabase
      .channel(`guild-bosses-${guildId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bosses',
          filter: `guild_id=eq.${guildId}`,
        },
        (payload) => {
          if (payload.eventType === 'UPDATE') {
            setBosses((prev) =>
              prev.map((b) =>
                b.id === (payload.new as Boss).id ? { ...b, ...payload.new } : b,
              ),
            );
          } else if (payload.eventType === 'INSERT') {
            setBosses((prev) => [...prev, payload.new as Boss]);
          } else if (payload.eventType === 'DELETE') {
            setBosses((prev) =>
              prev.filter((b) => b.id !== (payload.old as { id: string }).id),
            );
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [guildId, supabase]);

  const sorted = useMemo(
    () =>
      [...bosses].sort((a, b) => {
        if (!a.next_spawn_at) return 1;
        if (!b.next_spawn_at) return -1;
        return (
          new Date(a.next_spawn_at).getTime() -
          new Date(b.next_spawn_at).getTime()
        );
      }),
    [bosses],
  );

  return { bosses: sorted };
}
