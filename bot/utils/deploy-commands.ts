import { REST, Routes } from 'discord.js';
import { getCommandData } from '../commands/index';
import 'dotenv/config';

const token = process.env.DISCORD_BOT_TOKEN!;
const clientId = process.env.DISCORD_CLIENT_ID!;

const rest = new REST().setToken(token);

async function deploy() {
  try {
    const commands = getCommandData();
    console.log(`[Deploy] ${commands.length}개 명령어를 등록합니다...`);

    // 글로벌 명령어 등록
    await rest.put(Routes.applicationCommands(clientId), { body: commands });

    console.log('[Deploy] 명령어 등록 완료!');
  } catch (error) {
    console.error('[Deploy] 오류:', error);
  }
}

deploy();
