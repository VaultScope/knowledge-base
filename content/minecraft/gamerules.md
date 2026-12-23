---
related: minecraft/settings, minecraft/admins
ref: Minecraft Wiki: game rules | https://minecraft.wiki/w/Game_rule
---

# Game rules such as keep inventory

Game rules change how the world behaves, without any mod. Set them in the console.

```text
gamerule keepInventory true
gamerule mobGriefing false
gamerule playersSleepingPercentage 30
```

Newer Minecraft versions write rule names with underscores, for example `keep_inventory`. Type `gamerule ` and press Tab in the game to see the names your version knows.

## Each world has its own

On Paper and Purpur, the Nether and End are separate worlds. To set a rule there, run it in the game while standing in that dimension.

## World border

```text
worldborder center 0 0
worldborder set 6000
```
