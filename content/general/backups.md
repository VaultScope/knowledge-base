---
related: general/files-and-sftp, databases/postgresql, databases/mariadb
ref: Rclone SFTP | https://rclone.org/sftp/
---

# Back up and restore

Keep a copy of anything you would miss. Deleting or cancelling a server removes its files.

## What to copy

| Server | Folders and files |
|---|---|
| Minecraft | `world/`, `world_nether/`, `world_the_end/`, `plugins/`, `mods/`, `config/`, `server.properties` |
| Satisfactory | `.config/Epic/FactoryGame/Saved/SaveGames/` |
| Palworld | `Pal/Saved/` |
| Rust | `server/rust/` and `oxide/` or `carbon/` |
| FiveM | `resources/`, `server.cfg`, `txData/` |
| Web apps | `data/`, and `public/` for websites |

## Make a backup

1. Stop the server, or for Minecraft run `save-all flush` in the console.
2. In the panel, open **Backups** and create one, or compress the folders in the file manager and download the archive.
3. Keep a copy somewhere else as well.

## Restore

Stop the server, upload the archive, extract it over the existing folders and start again.

## Automate it

In the panel, **Schedules** can create backups or run commands on a timetable, for example every night at 05:00.
