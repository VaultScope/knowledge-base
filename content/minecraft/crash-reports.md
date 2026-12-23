---
related: minecraft/problems, general/console-and-logs
ref: mclo.gs | https://mclo.gs
---

# Read a crash report

## Find it

Crash reports are in `crash-reports/`, the full log in `logs/latest.log`.

## What to look for

| Line | Meaning |
|---|---|
| `Description:` | What the server was doing |
| `Caused by:` | The underlying error; read the last one |
| `Mod File:` or a package name | The mod or plugin involved |
| `OutOfMemoryError` | Not enough memory |
| `Attempted to load class ... for invalid dist DEDICATED_SERVER` | A client-only mod on the server |

## Get a second opinion

Paste the log at mclo.gs. It highlights errors and removes IP addresses before sharing.
