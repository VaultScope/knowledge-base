---
icon: pocketbase
related: general/backups
ref: PocketBase documentation | https://pocketbase.io/docs/
---

# PocketBase: backend in one app

## Create the admin account

On the first start the console prints a setup link. Open it with your app's public address in place of the local one, and create the superuser. The dashboard is at `/_/`.

## Use the API

```bash
curl https://your-app.vaultscope.dev/api/health
```

Define collections in the dashboard and set their **API rules**. A rule that is empty allows everyone; a locked rule allows only superusers.

## Common problems

### 403 from the API

The collection's API rules do not allow the request.

### Where is my data?

In `data/`. Use **Settings → Backups** and also download copies.
