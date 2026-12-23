---
icon: uptimekuma
related: apps/ntfy, general/backups
ref: Uptime Kuma wiki | https://github.com/louislam/uptime-kuma/wiki
---

# Uptime Kuma: monitor your services

## First start

Open the app's address **right after the order** and create the admin account. Until you do, anyone with the address can.

## Add a monitor

1. Select **Add New Monitor**.
2. Choose HTTP(s), TCP port or Ping.
3. Enter the address and an interval of 60 seconds.

## Get notified

Under **Settings → Notifications**, add email, Discord or ntfy and press **Test**.

## Public status page

Create one under **Status Pages** and add your monitors.

## Common problems

### A monitor is down but the site works for me

Check the address includes `https://`, and whether the site blocks automated requests. Raise **Retries** to 2 or 3 to ignore short blips.

### Data

Everything is in `data/`. Include it in [backups](../general/backups.md).
