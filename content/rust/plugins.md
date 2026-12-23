---
related: rust/admin, rust/problems
ref: uMod (Oxide) plugins | https://umod.org/plugins
ref: Carbon | https://carbonmod.gg
---

# Install plugins (Oxide or Carbon)

## Choose a framework

Under **Startup**, set the mod framework to `oxide` or `carbon`, then restart. Use one, not both. `vanilla` runs no plugins.

## Add a plugin

| Framework | Plugin folder | Config folder |
|---|---|---|
| Oxide | `oxide/plugins/` | `oxide/config/` |
| Carbon | `carbon/plugins/` | `carbon/configs/` |

Upload the `.cs` file into the plugin folder. It loads without a restart; watch the console for errors.

## Permissions

With Oxide:

```text
oxide.grant group default kits.use
oxide.grant user STEAMID64 kits.admin
```

With Carbon use `c.grant` the same way.

## After a Rust update

Rust updates monthly and plugins can break. Restart the server so the framework updates, then update the plugins that show errors. Modded servers are listed separately in the in-game browser.
