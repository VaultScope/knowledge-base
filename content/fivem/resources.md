---
icon: fivem
related: fivem/txadmin-and-admins, fivem/problems
ref: Cfx.re: server commands and server.cfg | https://docs.fivem.net/docs/server-manual/server-commands/
---

# Add scripts, cars and maps

Everything you add to FiveM is a **resource**: a folder with an `fxmanifest.lua`.

## Install a resource

1. Upload its folder into `resources/`. You can group folders in brackets, such as `resources/[cars]/`.
2. Add a line to `server.cfg`, using the folder's name:

```text
ensure my-resource
```

3. Restart, or run `refresh` and `ensure my-resource` in the console.

## Order matters

Put libraries and frameworks (for example `oxmysql`, `es_extended` or `qb-core`) above the resources that use them.

## Scripts that need a database

Order a [MariaDB app](../databases/mariadb.md) and set the connection string in `server.cfg` as the script describes.

## Server name, players and key

Name, player limit and licence key are under **Startup** and are written into `server.cfg` at start. More than 48 players needs your own Cfx.re subscription.
