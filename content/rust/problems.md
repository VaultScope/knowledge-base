---
accordion: yes
related: rust/plugins, rust/wipe-and-map, general/cannot-connect
---

# Rust: common problems

## Startup

### The server takes very long to start

Normal for the first start and after a wipe: the map is generated. Large maps take longer. Wait for `Server startup complete`.

### The server is killed while loading

It ran out of memory. Lower the map size or choose a larger plan.

## Playing

### Players cannot join after an update

The server is older than the game. Restart it so it updates.

### Plugins stopped working

Restart so Oxide or Carbon updates, then update the plugins. Remove one at a time to find a broken one.

### Admin commands say no permission

Run `ownerid` with your SteamID64 and `server.writecfg`, then reconnect.

### I cannot connect from the server list

Press F1 and type `client.connect address:port` with the values from the **Connect** card.
