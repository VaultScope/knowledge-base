---
icon: fivem
related: fivem/resources, fivem/problems
ref: Cfx.re keys | https://portal.cfx.re
ref: txAdmin | https://github.com/citizenfx/txAdmin
---

# txAdmin and admin rights

## Switch on txAdmin

txAdmin is a web panel for your FiveM server. It is off by default.

1. Under **Startup**, set `TXADMIN_ENABLE` to `1` and restart.
2. Open the txAdmin address and port from the **Connect** card.
3. Enter the PIN shown in the console and link your Cfx.re account.

Finish this setup right away, before someone else does.

## Admins without txAdmin

Add to `server.cfg` with your own identifier:

```text
add_ace group.admin command allow
add_principal identifier.fivem:1234567 group.admin
```

## Licence key

Create a free key at [portal.cfx.re](https://portal.cfx.re) and enter it under **Startup**. Never share it.
