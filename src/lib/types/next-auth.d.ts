import 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      discord_id: string;
      discord_username: string;
      guilds: string[];
    };
  }

  interface User {
    discord_id: string;
    discord_username: string;
    guilds: string[];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    discord_id: string;
    discord_username: string;
    avatar?: string;
    guilds: string[];
    access_token?: string;
  }
}
