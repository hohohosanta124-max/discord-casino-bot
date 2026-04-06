const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { checkNewUser } = require('./utils/newUser');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'));

for (const file of commandFiles) {
  const mod = require(path.join(commandsPath, file));

  if (mod.name) {
    client.commands.set(mod.name, mod);
    if (mod.aliases) mod.aliases.forEach(a => client.commands.set(a, mod));
  }

  // Register sub-commands (bj.hit, bj.stand, etc.)
  for (const key of Object.keys(mod)) {
    const sub = mod[key];
    if (sub && typeof sub === 'object' && sub.name && sub.execute) {
      client.commands.set(sub.name, sub);
      if (sub.aliases) sub.aliases.forEach(a => client.commands.set(a, sub));
    }
  }
}

const PREFIX = process.env.PREFIX || '!';

client.once('ready', () => {
  console.log(`✅ Casino Bot online as ${client.user.tag}`);
  client.user.setActivity('🎰 Casino | !help', { type: 0 });
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(PREFIX)) return;

  // Check if new user and send welcome bonus
  await checkNewUser(message);

  const args = message.content.slice(PREFIX.length).trim().split(/\s+/);
  const commandName = args.shift().toLowerCase();

  const command = client.commands.get(commandName);
  if (!command) return;

  try {
    await command.execute(message, args);
  } catch (err) {
    console.error(err);
    message.reply('❌ An error occurred. Try again.').catch(() => {});
  }
});

client.login(process.env.DISCORD_TOKEN);
