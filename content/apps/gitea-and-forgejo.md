---
icon: gitea
related: databases/postgresql, general/backups
ref: Gitea documentation | https://docs.gitea.com
ref: Forgejo documentation | https://forgejo.org/docs/latest/
---

# Gitea and Forgejo: host Git repositories

## First start

1. Open the app's address. The setup page appears.
2. Keep **SQLite**, or enter a database you created.
3. Set the base URL to your app's `https://` address.
4. Open **Administrator account settings** and create your account, then install. Do this right after ordering.

## Push a repository

```bash
git remote add origin https://your-app.vaultscope.dev/you/project.git
git push -u origin main
```

Use an access token from **Settings → Applications** instead of your password.

## Stop public sign-ups

In `data/custom/conf/app.ini`, under `[service]`, set `DISABLE_REGISTRATION = true` and restart.

## Common problems

### Git over SSH does not work

Only the web port is exposed. Use HTTPS addresses.

### Clone links show the wrong address

Set `ROOT_URL` under `[server]` in `app.ini` to your address and restart.
