import { Client, Collection } from 'discord.js';
import { cutCommand } from './cut';
import { timerCommand } from './timer';
import { bossCommand } from './boss';
import { rankCommand } from './rank';

const commands = [cutCommand, timerCommand, bossCommand, rankCommand];

export function loadCommands(client: Client) {
  client.commands = new Collection();
  for (const command of commands) {
    client.commands.set(command.data.name, command);
  }
}

export function getCommandData() {
  return commands.map((c) => c.data.toJSON());
}
