---
related: minecraft/admins, minecraft/performance, minecraft/problems
ref: PaperMC: adding plugins | https://docs.papermc.io/paper/adding-plugins/
ref: Hangar plugin repository | https://hangar.papermc.io
---

# Install plugins (Paper and Purpur)

Plugins change the server only. Players need nothing extra. They work on **Paper** and **Purpur**, not on Vanilla, Fabric, Forge or NeoForge.

## Install

1. Download the `.jar` from [Hangar](https://hangar.papermc.io), [Modrinth](https://modrinth.com/plugins) or the author's page. Pick a build for your Minecraft version.
2. Stop the server.
3. Upload the file into `plugins/`.
4. Start the server and watch the console for errors.

Run `plugins` in the console to see the list. Green entries loaded, red ones failed.

## Configure

Each plugin creates a folder such as `plugins/Essentials/` on its first start. Edit the files there and restart.

## Update or remove

Stop the server, replace or delete the `.jar`, start again. Keep the plugin's folder if you want to keep its settings. Do not use `/reload`; it often leaves plugins half loaded.
