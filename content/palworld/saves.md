---
related: general/backups, palworld/settings
ref: Palworld: dedicated server guide | https://docs.palworldgame.com/getting-started/deploy-dedicated-server/
---

# Back up, move or reset a world

## Where the world is

```text
Pal/Saved/SaveGames/0/WORLD_ID/
```

`WORLD_ID` is a long string of letters and numbers.

## Upload a world

1. Stop the server.
2. Upload your world folder into `Pal/Saved/SaveGames/0/`.
3. In `Pal/Saved/Config/LinuxServer/GameUserSettings.ini`, set `DedicatedServerName=` to that folder's name.
4. Start the server.

A world from a co-op game usually keeps the map and bases, but the host's own character does not carry over without converting the save.

## Start over

Stop the server, rename the world folder and start. Keep the old folder until you are sure.
