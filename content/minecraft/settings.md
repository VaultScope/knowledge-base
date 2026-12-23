---
related: minecraft/worlds, minecraft/admins
ref: Minecraft Wiki: server.properties | https://minecraft.wiki/w/Server.properties
---

# Server settings (server.properties)

Edit `server.properties` with the server stopped, then start it.

## Common settings

| Setting | Meaning |
|---|---|
| `motd` | Text shown in the server list |
| `max-players` | Player limit |
| `difficulty` | `peaceful`, `easy`, `normal`, `hard` |
| `gamemode` | `survival`, `creative`, `adventure` |
| `pvp` | Whether players can hurt each other |
| `view-distance` | Chunks sent to players; the biggest load on the server |
| `online-mode` | Keep `true`: it checks that players own their account |

`server-ip`, `server-port` and `query.port` are set by the panel at every start. Changing them has no effect.

## Server icon

Upload a 64 × 64 PNG named `server-icon.png` to the main folder and restart.

## Minecraft EULA

The server starts only when `eula.txt` contains `eula=true`. You accept the EULA when ordering.
