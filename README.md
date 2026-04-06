# 🎰 Discord Casino Bot

A Discord casino bot with LTC-backed points, animated games, and a built-in house edge.

---

## Features

| Command | Description |
|---|---|
| `!cf <amount> <h/t>` | Coinflip — animated, 46% win chance |
| `!slots <amount>` | Slot machine — up to 10x payout |
| `!bj <amount>` | Blackjack — `!hit` `!stand` `!double` |
| `!bal [@user]` | Check point balance |
| `!lb` | Leaderboard |
| `!addpoints @user <amount>` | Admin: give points |
| `!removepoints @user <amount>` | Admin: remove points |

Amount shortcuts: `all`, `half`, or `50p` syntax supported everywhere.

---

## Setup

### 1. Prerequisites
- [Node.js v18+](https://nodejs.org/)
- A Discord bot token from the [Developer Portal](https://discord.com/developers/applications)

### 2. Install
```bash
git clone <your-repo>
cd discord-casino-bot
npm install
```

### 3. Configure
```bash
cp .env.example .env
# Edit .env and fill in your DISCORD_TOKEN and OWNER_ID
```

### 4. Enable Discord Intents
In the Discord Developer Portal → Your App → Bot:
- ✅ SERVER MEMBERS INTENT
- ✅ MESSAGE CONTENT INTENT

### 5. Run
```bash
npm start
# or for auto-restart during development:
npm run dev
```

---

## Adding Points (LTC Deposits)

When a user pays LTC to your wallet:
1. Go to your Discord server
2. Run: `!addpoints @username <amount>`

Points are stored in `data/users.json` and persist across restarts.

---

## House Edge Summary

| Game | Player Win Chance | House Edge |
|---|---|---|
| Coinflip | 46% | ~8% |
| Slots | ~40% (any payout) | ~15% |
| Blackjack | ~44% | ~8% |

These are configured at the top of each command file if you want to adjust them.

---

## Admin Role
Create a role called **"Casino Admin"** in your server. Members with this role can use `!addpoints` and `!removepoints`. You can change the role name in `.env` via `ADMIN_ROLE=`.
