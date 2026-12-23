---
related: palworld/admin, palworld/problems
ref: Palworld: configuration parameters | https://docs.palworldgame.com/settings-and-operation/configuration/
---

# Change world settings

## Set in the panel

These are written into the config at every start, so change them under **Startup**: server name, description, join password, admin password, max players and crossplay platforms.

## Set in the config file

Rates and gameplay options are in:

```text
Pal/Saved/Config/LinuxServer/PalWorldSettings.ini
```

1. Stop the server.
2. Edit the values inside `OptionSettings=(...)`, keeping the commas and brackets.
3. Start the server.

| Setting | Effect |
|---|---|
| `ExpRate` | Experience gained |
| `PalCaptureRate` | How easily Pals are caught |
| `CollectionDropRate` | Resources from gathering |
| `DayTimeSpeedRate`, `NightTimeSpeedRate` | Length of day and night |
| `DeathPenalty` | `None`, `Item`, `ItemAndEquipment`, `All` |
| `bEnableInvaderEnemy` | Raids on your base |

> **Reinstall** replaces this file with the default and keeps your old one next to it with a date in its name.

## Changes do not apply

Edit with the server stopped. Some world options saved in `WorldOption.sav`, for example from an uploaded co-op world, override the config file; remove that file from the world folder.
