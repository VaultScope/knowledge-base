---
icon: docker
related: apps/caddy, general/files-and-sftp
ref: Domains and HTTPS | https://docs.vaultscope.de/ocd/domains
---

# Docker Custom Container: host a static website

This app serves the files in `public/` over the web. HTTPS is handled for you.

## Publish your site

1. Build your site on your computer.
2. Upload the output into `public/`, with `index.html` at the top.
3. Reload the page. No restart is needed.

## Add your own domain

Add it on the app's **Domains & Routing** tab, see [Domains and HTTPS](https://docs.vaultscope.de/ocd/domains).

## What it cannot do

It serves files only: no PHP, no server code and no custom images. For server code use a [runtime](../runtimes/your-code.md).

## Common problems

### I still see "It works"

Your `index.html` is not directly in `public/`, for example it is in `public/dist/`. Move the files up one level.
