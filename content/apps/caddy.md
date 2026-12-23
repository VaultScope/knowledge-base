---
icon: caddy
related: apps/static-site, general/files-and-sftp
ref: Caddy | https://caddyserver.com/docs/
---

# Caddy: serve files

The Caddy app runs as a file server for `public/`.

## Publish files

Upload into `public/`. `index.html` is shown at your address.

## Limits

The app starts Caddy's file server, so a `Caddyfile` you upload is not read. Reverse proxy rules and redirects are not available in this app. HTTPS is added in front of it.

## Common problems

### 404 on a page that exists

Paths are case-sensitive: `About.html` and `about.html` are different.
