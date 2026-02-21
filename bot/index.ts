import { Client, GatewayIntentBits, Collection, Events } from 'discord.js';
import { loadCommands } from './commands/index';
import { startAlertScheduler } from './services/alert-service';
import 'dotenv/config';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
  ],
});

// 명령어 컬렉션 확장
declare module 'discord.js' {
  interface Client {
    commands: Collection<string, { data: unknown; execute: Function; autocomplete?: Function }>;
  }
}

client.commands = new Collection();
loadCommands(client);

// Ready 이벤트
client.once(Events.ClientReady, (readyClient) => {
  console.log(`[Chronos Bot] ${readyClient.user.tag} 로그인 완료`);
  console.log(`[Chronos Bot] ${readyClient.guilds.cache.size}개 서버에서 활동 중`);

  // 젠 알림 스케줄러 시작
  startAlertScheduler(client);
});

// 인터랙션 처리
client.on(Events.InteractionCreate, async (interaction) => {
  if (interaction.isAutocomplete()) {
    const command = client.commands.get(interaction.commandName);
    if (command?.autocomplete) {
      try {
        await command.autocomplete(interaction);
      } catch (error) {
        console.error('[Autocomplete Error]', error);
      }
    }
    return;
  }

  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`[Command Error: ${interaction.commandName}]`, error);
    const content = '명령어 실행 중 오류가 발생했습니다.';
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content, ephemeral: true });
    } else {
      await interaction.reply({ content, ephemeral: true });
    }
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
