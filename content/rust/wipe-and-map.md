---
related: rust/plugins, general/backups
ref: RustMaps | https://rustmaps.com
---

# Wipe the server and change the map

## Set map size and seed

Under **Startup**, set the map size (3000 is the default) and a seed. Preview seeds on RustMaps.

## Map wipe (keeps blueprints)

1. Stop the server.
2. In `server/rust/`, delete the files ending in `.map`, `.sav` and `.sav.1` and similar.
3. Change the seed if you want a new map.
4. Start the server.

## Full wipe (also removes blueprints)

Also delete `player.blueprints.*.db` in the same folder.

## Monthly forced wipe

Facepunch releases an update on the first Thursday of each month that wipes maps. Restart the server afterwards so it updates.

## Custom map

Set `MAP_URL` under **Startup** to a direct download link of your `.map` file.
