---
related: runtimes/nodejs, runtimes/python, general/console-and-logs
description: Keep a Discord bot online with the Node.js or Python runtime, including token handling and common errors.
ref: Discord developer portal | https://discord.com/developers/applications
---

# Host a Discord bot

Use the [Node.js](../runtimes/nodejs.md) or [Python](../runtimes/python.md) runtime. A bot needs no domain and no open port.

## Steps

1. Create the application and bot in Discord's developer portal and copy the token.
2. Upload your code without `node_modules` or virtual environment folders.
3. In the dashboard, open the app's **Environment Variables (.env)** tab and add `DISCORD_TOKEN`. The app must be running to save.
4. Set the main file under **Startup** and restart.

```js
client.login(process.env.DISCORD_TOKEN);
```

> Never put the token in your code or in Git. If it leaks, reset it in the developer portal at once.

## Common problems

### Used disallowed intents

Switch on the intents your bot asks for, such as Message Content, on the **Bot** page of the developer portal.

### The bot starts, then stops

Read the console. An unhandled error ends the program; catch errors and log them.
