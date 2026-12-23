---
accordion: yes
related: minecraft/versions, minecraft/performance, general/cannot-connect
---

# Minecraft: common problems

Read the console first. The first `ERROR` or `Caused by` line usually names the cause.

## Startup

### The server stops and mentions the EULA

Set `eula=true` in `eula.txt` and start again.

### UnsupportedClassVersionError

The Java version is too old for this server or a plugin. [Choose another Java image](versions.md#change-the-java-version).

### A mod or plugin crashes the server at start

The console names it. Check that it matches your Minecraft version and loader, that its required libraries are installed, and that it is not a client-only mod. To find it by elimination, remove half of the files, start, and repeat.

### Out of memory

The console shows `OutOfMemoryError` or the server is killed. Remove heavy mods, lower the view distance or choose a larger plan.

## Joining

### Mismatched mod channel list, or missing mods

Your mods differ from the server's. Install the same pack and version on your computer.

### Outdated server or outdated client

Your game version differs from the server's. Change the version in your launcher or [on the server](versions.md).

### Failed to verify username

Restart your launcher and sign in again. Leave `online-mode=true`.

### You are not white-listed

Add the player with `whitelist add Name` in the console.
