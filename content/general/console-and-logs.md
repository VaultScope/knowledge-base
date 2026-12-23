---
related: general/cannot-connect, general/schedules
ref: mclo.gs: share a log | https://mclo.gs
---

# Read the console and share logs

The console shows what your server is doing, and it is the first place to look when something fails.

## Open it

Select **View in OCD** in the dashboard, then **Console**. You can type commands in the line below the output.

## Find the cause

Scroll to the **first** error, not the last. Later errors usually follow from it. Look for `ERROR`, `Exception`, `Caused by` or `failed`.

## Where log files are

| Server | Log files |
|---|---|
| Minecraft | `logs/latest.log`, crashes in `crash-reports/` |
| Satisfactory | `FactoryGame/Saved/Logs/` |
| Palworld | The console |
| Rust with Oxide or Carbon | `oxide/logs/` or `carbon/logs/` |
| Web apps and runtimes | The console |

## Share a log safely

Before you post a log anywhere, remove passwords, tokens, licence keys and players' IP addresses. For support, attach it to a [ticket](https://vaultscope.de/dashboard/support).
