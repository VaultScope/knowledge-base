---
related: palworld/settings, general/backups
ref: Palworld: server commands | https://docs.palworldgame.com/settings-and-operation/commands/
---

# Admin commands

Set an **admin password** under **Startup** first. Commands do not work without it.

## From the panel console

Type the command without a slash:

```text
ShowPlayers
Save
Broadcast Restart_in_5_minutes
KickPlayer steam_00000000000000000
BanPlayer steam_00000000000000000
Shutdown 60 Restarting
```

`ShowPlayers` lists the IDs to use for kick and ban.

## In the game

Press Enter to open chat, type `/AdminPassword yourpassword`, then use commands with a slash, such as `/Save`.

## Restart daily

Palworld uses more memory the longer it runs, so restart it once a day. Look under **Schedules** in the panel, and create a restart schedule if there is none.
