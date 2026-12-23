---
related: general/backups, minecraft/settings
ref: Minecraft Wiki: server.properties | https://minecraft.wiki/w/Server.properties
---

# Upload, replace or reset a world

## Upload your own world

1. On your computer, open `.minecraft/saves/` and zip the world folder.
2. Stop the server.
3. Upload and extract it in the server's main folder.
4. Either rename it to `world`, or set `level-name` in `server.properties` to the folder's name.
5. Start the server.

On Paper and Purpur the Nether and End are stored separately as `world_nether/` and `world_the_end/`. Paper moves them over from a single-player world on first start.

## Start a new world

Stop the server, delete or rename `world/` (and the two dimension folders), and start. To use a specific seed, set `level-seed` in `server.properties` first.

## Download your world

Stop the server, compress `world/` in the file manager and download the archive.

## Add datapacks

Upload them into `world/datapacks/` and run `reload` in the console.
