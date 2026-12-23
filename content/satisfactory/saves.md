---
related: general/backups, satisfactory/first-setup
ref: Satisfactory Wiki: save files | https://satisfactory.wiki.gg/wiki/Save_files
---

# Upload or download your save

## Upload a single-player save from the game

1. In **Server Manager**, select your server and open **Manage Saves**.
2. Choose **Upload Save**, pick your save and confirm.
3. Load it.

Your computer keeps saves in `%LOCALAPPDATA%\FactoryGame\Saved\SaveGames\`.

## Over SFTP

Server saves are here:

```text
.config/Epic/FactoryGame/Saved/SaveGames/server/
```

The folder starts with a dot, so switch on hidden files in your SFTP client. Upload the `.sav` file, restart and load it in the Server Manager.

## Blueprints

Put `.sbp` and `.sbpcfg` files into `.config/Epic/FactoryGame/Saved/SaveGames/blueprints/SESSION_NAME/`.

## Autosaves

The number kept is set under **Startup**.
