---
related: rust/admin, rust/plugins
ref: Facepunch: creating a server | https://wiki.facepunch.com/rust/Creating-a-server
---

# Server name, description and banner

## Set them in the console

```text
server.hostname "My Server | Weekly wipe"
server.description "Friendly PvE.\nWipes every Thursday."
server.headerimage "https://example.com/banner.jpg"
server.url "https://example.com"
server.tags "weekly,vanilla"
server.writecfg
```

The banner should be 1024 × 512 pixels, linked directly.

## Name or description changes back

Values set under **Startup** are applied again at each start. Change them there.

## Ban and unban

```text
banid STEAMID64 "name" "reason"
unban STEAMID64
server.writecfg
```
