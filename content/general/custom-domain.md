---
related: general/cannot-connect, apps/static-site
ref: Domains and HTTPS | https://docs.vaultscope.de/ocd/domains
---

# Use your own domain or a nicer address

## The free subdomain

Every app and game server gets one `*.vaultscope.dev` name. You find and manage it in the dashboard.

## For a game server

The name points straight at your game. Minecraft also gets an SRV record, so players type the name without a port. For other games, players type `name:port`.

## For a web app

The name opens your app over HTTPS.

## Your own domain

Needs the Domain Add-On. Add it on the **Domains & Routing** tab and create the [DNS records](https://docs.vaultscope.de/ocd/domains#dns-records-for-your-own-domain) shown there.

## It does not work yet

DNS changes can take up to an hour. Turn off any proxy in front of the record, such as Cloudflare's orange cloud.
