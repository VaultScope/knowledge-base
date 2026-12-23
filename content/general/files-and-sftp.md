---
related: general/backups, general/cannot-connect
ref: OCD Panel: console, files and SFTP | https://docs.vaultscope.de/ocd/panel
---

# Upload and edit files

Every game server and app has its own files. You reach them in the OCD Panel or over SFTP.

## Open the file manager

Open the server in the [dashboard](https://vaultscope.de/dashboard/odp), select **View in OCD** and open **Files**. Use it to edit text files, upload, and compress or extract archives.

## Connect with SFTP

Use SFTP for large folders such as worlds and modpacks.

| Setting | Value |
|---|---|
| Protocol | SFTP |
| Host | `fsn1.ocd.vaultscope.de` |
| Port | `2022` |
| Username | `your-username.server-id`, shown in the panel under **Settings → SFTP Details** |
| Password | Your SFTP password from [Account → Security](https://vaultscope.de/dashboard/profile/mfa) |

FileZilla and WinSCP work with these values. The folder you land in is the server's main folder, so paths in these guides start there.

## Upload many files at once

1. Zip the folder on your computer.
2. Upload the archive in the file manager.
3. Right-click it and choose **Unarchive**.

This is much faster than uploading thousands of small files.

> Stop the server before you replace worlds, saves or mods. A running server can overwrite your files when it saves.
