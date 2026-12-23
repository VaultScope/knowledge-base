---
related: minecraft/mods, minecraft/versions, general/backups
ref: Modrinth modpacks | https://modrinth.com/modpacks
ref: Feed The Beast | https://www.feed-the-beast.com
---

# Run a modpack

## Choose the server type

| Where the pack comes from | Server type | What to enter |
|---|---|---|
| Modrinth | Minecraft: Modrinth modpack | Project ID or slug, optionally a version ID |
| Feed The Beast | Minecraft: FTB modpack | Modpack ID, or a search term of at least 4 letters |
| CurseForge | Minecraft: CurseForge modpack | Not orderable at the moment |

For a CurseForge pack today, order the matching loader (Forge, NeoForge or Fabric), download the pack's **server files** and upload them yourself.

## Find the Modrinth project slug

It is the last part of the address: for `modrinth.com/modpack/adrenaserver` the slug is `adrenaserver`. Check that the pack supports servers.

## Upload a server pack yourself

1. Stop the server and make a [backup](../general/backups.md).
2. Delete the old `mods/` and `config/` folders.
3. Upload and extract the server pack's `mods/`, `config/` and `defaultconfigs/`.
4. Make sure the Minecraft and loader versions match the pack, then start.

## Update a pack

1. Back up your world.
2. Change the version ID under **Startup** in the panel.
3. Select **Reinstall** in the dashboard. Reinstalling can replace `mods/` and `config/`, so keep a copy of your changes.

## Memory

Large packs need 6 to 10 GB. If the server runs out of memory, move to a bigger plan.
