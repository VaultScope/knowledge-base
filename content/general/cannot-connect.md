---
related: general/files-and-sftp
ref: Domains and HTTPS | https://docs.vaultscope.de/ocd/domains
---

# Cannot connect to your server

## Check these first

1. The server shows **Running** in the dashboard.
2. The console says it is ready. The first start can take several minutes.
3. You copied the address and port from the **Connect** card exactly. Your port is not the game's usual default.
4. The game on your computer has the same version and the same mods as the server.

## Ports

Your port is reserved for your server. Do not change it in config files: the server only receives traffic on the assigned port, and several games have their port rewritten from the panel at each start.

## A web app shows an error page

- The app must listen on the port in the `SERVER_PORT` variable and on the address `0.0.0.0`, not `localhost`.
- Read the console for a crash during start.
- For your own domain, check the [DNS records](https://docs.vaultscope.de/ocd/domains#dns-records-for-your-own-domain).

## Still stuck

[Open a ticket](https://vaultscope.de/dashboard/support) with the server name, the time you tried, and the last console lines.
