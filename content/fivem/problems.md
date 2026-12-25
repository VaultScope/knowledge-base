---
accordion: yes
related: fivem/resources, general/cannot-connect
---

# FiveM: common problems

## Startup

### Invalid licence key

Check the key under **Startup** for spaces or missing characters, or create a new one.

### Couldn't find resource or couldn't start resource

1. Make sure the folder name matches the `ensure` line exactly.
2. Make sure the folder contains `fxmanifest.lua`.
3. Start dependencies first, for example `oxmysql`, then `ox_lib`, then your framework, then other scripts.
4. If you added the folder while the server was running, type `refresh` in the **Console**, then `ensure resourcename`.

### You lack the required entitlement

A script you bought must be on the same Cfx.re account as the licence key of your server. You can create a server licence key on the [Cfx.re Portal](https://portal.cfx.re/). Restart your server afterwards.

## Joining

### How do players connect?

Press F8 in FiveM and type `connect address:port` with the values from the **Connect** card.

### The server is not in the public list

1. Wait up to 10 minutes after startup.
2. Test a direct connection: press F8 in FiveM and type `connect address:port`.
3. Open `http://address:port/info.json` in your browser. If it does not load, [open a ticket](https://vaultscope.de/dashboard/support).
4. If `sv_master1 ""` is active in `server.cfg`, remove the line or put `#` in front of it.
5. Check the licence key and the server name, and complete your server details in the Cfx.re Portal.

### Stuck on "Awaiting scripts"

A resource is usually missing or failed to start. Check the **Console** for errors and fix them. Make sure the basic resources are started, such as `mapmanager` and `spawnmanager`, or the equivalent of your framework.
