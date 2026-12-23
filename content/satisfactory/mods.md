---
related: satisfactory/problems, general/files-and-sftp, general/backups
ref: Modding docs: mods on dedicated servers | https://docs.ficsit.app/satisfactory-modding/latest/ForUsers/DedicatedServerSetup.html
ref: Satisfactory Mod Repository | https://ficsit.app
---

# Install mods on Satisfactory

Use the **Satisfactory Mod Manager** (SMM) on your computer. It uploads the mods and the mod loader to your server over SFTP.

## Before you start

- Stop the server in the dashboard.
- [Back up](../general/backups.md) your save.
- Get your SFTP username and password, see [Upload and edit files](../general/files-and-sftp.md#connect-with-sftp).

## Add your server to the Mod Manager

1. Install SMM from [ficsit.app](https://ficsit.app) and open it.
2. Under **Other**, select **Manage Servers**, then add a server.
3. Choose SFTP and enter the path in this form:

```text
sftp://USERNAME:PASSWORD@fsn1.ocd.vaultscope.de:2022/
```

The path `/` is your server's main folder, which holds `FactoryServer.sh`. Characters such as `@`, `:` or `#` in your password must be percent-encoded (`@` becomes `%40`).

## Install

1. Pick your server in the game version list at the top of SMM.
2. Install the mods you want. Choose mods that list dedicated server support.
3. Wait until SMM finishes, then start the server.
4. Switch SMM back to your own game and install **the same mods in the same versions**. Every player needs them.

> Do not copy your computer's `Mods` folder to the server. Server and client builds differ.

## Mod settings

SMM cannot edit mod settings on a server. Change the config files in `FactoryGame/Configs/` with the server stopped.

## After a game update

The server updates itself on start. Mods can lag behind a new game version, and then the server may fail to start. Update the mods in SMM, or remove them until new builds are out.
