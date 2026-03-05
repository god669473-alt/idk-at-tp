# Discord Link Generator Bot

This repository contains a Discord bot that generates secure links with various
anti‑abuse and premium features. It follows the blueprint outlined by the
developer and serves as a starting point for the full system implementation.

## Setup

1. Copy `.env.example` to `.env` and fill in your bot token.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the bot:
   ```bash
   npm run dev
   ```

## Architecture

- `src/index.js` – bootstraps the Discord client and loads commands/events
- `src/commands/` – slash command definitions
- `src/events/` – event listeners (ready, interactionCreate, etc.)
- `data/` – storage for link pools, premium users, etc. (currently empty)

The design supports verification, cooldowns, premium tiers, anti‑abuse,
antileak protection, ephemeral delivery, logging, and analytics.

## Next Steps

- Implement verification flow and role assignment
- Add persistent storage (SQLite, JSON, etc.)
- Flesh out bot commands and button interactions
- Build admin utilities and logging

Feel free to extend or modify according to the system blueprint.