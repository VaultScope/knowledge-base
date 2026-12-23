---
icon: ntfy
related: apps/uptime-kuma
ref: ntfy documentation | https://docs.ntfy.sh
---

# ntfy: push notifications

## Send a message

```bash
curl -d "Backup finished" https://your-app.vaultscope.dev/my-secret-topic-8f3k2
```

## Receive it

In the ntfy phone app, add a subscription, choose **Use another server**, enter your app's address and the topic name.

## Keep topics private

This app runs without user accounts, so **anyone who knows a topic name can read it and write to it**. Use long, random topic names and never send passwords or secrets.

## Common problems

### No notifications on iPhone

Instant delivery on iOS needs extra server settings that this app does not provide. Messages arrive when you open the app.
