import NextAuth from 'next-auth';
import Discord from 'next-auth/providers/discord';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Discord({
      clientId: process.env.AUTH_DISCORD_ID!,
      clientSecret: process.env.AUTH_DISCORD_SECRET!,
      authorization: {
        params: {
          scope: 'identify email guilds',
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.discord_id = (profile as Record<string, unknown>).id as string;
        token.discord_username = (profile as Record<string, unknown>).username as string;
        token.avatar = (profile as Record<string, unknown>).avatar as string;
        token.access_token = account.access_token;

        // Discord API에서 유저의 서버 목록 가져오기
        try {
          const res = await fetch('https://discord.com/api/v10/users/@me/guilds', {
            headers: { Authorization: `Bearer ${account.access_token}` },
          });
          if (res.ok) {
            const guilds = (await res.json()) as Array<{ id: string }>;
            token.guilds = guilds.map((g) => g.id);
          } else {
            token.guilds = [];
          }
        } catch {
          token.guilds = [];
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user.discord_id = token.discord_id as string;
      session.user.discord_username = token.discord_username as string;
      session.user.guilds = (token.guilds as string[]) ?? [];
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
});
