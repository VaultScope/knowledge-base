---
related: minecraft/plugins, general/cannot-connect
ref: GeyserMC setup | https://geysermc.org/wiki/geyser/setup/
ref: GeyserMC downloads | https://geysermc.org/download/
---

# Let Bedrock players join (Geyser)

[Geyser](https://geysermc.org) lets phone, console and Windows Bedrock players join a Java server. These steps are for Paper and Purpur.

## Install

1. Upload the Geyser plugin, and Floodgate if Bedrock players have no Java account, into `plugins/`.
2. Start the server once, then stop it.
3. In `plugins/Geyser-Spigot/config.yml`, under `bedrock`, set `clone-remote-port: true`.
4. Start the server.

With that setting Geyser listens on your server's own port number over UDP, so you need no second port.

## Connect from Bedrock

Add a server with the address and the same port shown on the **Connect** card.

If Bedrock players cannot reach it, [open a ticket](https://vaultscope.de/dashboard/support) and ask whether UDP is open on your port.
