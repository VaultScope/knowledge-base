---
related: rust/plugins, rust/wipe-and-map
ref: Facepunch: server administration | https://wiki.facepunch.com/rust/Creating-a-server
---

# Admins and RCON

## Make yourself admin

Find your SteamID64, then in the panel console:

```text
ownerid 76561198000000000 "YourName"
server.writecfg
```

Reconnect in the game. Press F1 there to open the console.

Use `moderatorid` for moderators.

## Server name and description

The name is under **Startup**. Set the description there too, or with `server.description "text"` followed by `server.writecfg`.

## RCON

Web RCON tools connect with the RCON port from the **Connect** card and the RCON password under **Startup**. Set a long password and keep it private: it gives full control.

## Useful commands

```text
status
kick "name" "reason"
ban STEAMID64 "reason"
save
```
