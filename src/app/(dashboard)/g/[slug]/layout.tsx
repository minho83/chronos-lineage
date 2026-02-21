import { Sidebar } from '@/components/dashboard/sidebar';
import { createServerSupabase } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';

export default async function GuildLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const supabase = createServerSupabase();
  const { data: guild } = await supabase
    .from('guilds')
    .select('name, slug')
    .eq('slug', params.slug)
    .single();

  if (!guild) {
    notFound();
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar slug={params.slug} guildName={guild.name} />
      <main className="flex-1 p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
