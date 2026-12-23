---
related: minecraft/modpacks, minecraft/versions, minecraft/problems
ref: Fabric | https://fabricmc.net
ref: NeoForge | https://neoforged.net
---

# Install mods (Fabric, Forge, NeoForge)

Mods need a matching server type. A Fabric mod does not run on Forge, and Paper runs no mods at all. Choose the type when you order the server.

## Install

1. Download the mod for your **loader** and your exact **Minecraft version**.
2. Download every mod it lists as required. Most Fabric mods need **Fabric API**.
3. Stop the server.
4. Upload the files into `mods/`.
5. Start the server.

## Players need them too

Mods that add blocks, items or creatures must be installed on the server and on every player's computer, in the same versions. Performance and administration mods can often stay on the server only.

## Do not upload client mods

Mods for shaders, minimaps or menus can crash the server. Check that the mod's page lists **server** as a supported side.

## Configure

Mod settings are in `config/`, some in `world/serverconfig/`. Edit with the server stopped.
