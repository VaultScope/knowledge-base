---
related: minecraft/performance, minecraft/plugins
ref: Chunky | https://modrinth.com/plugin/chunky
---

# Pre-generate your world

Creating new terrain is expensive. Doing it before players arrive removes much of the lag from exploring.

## With Chunky

Install the Chunky plugin or mod, then in the console:

```text
chunky radius 3000
chunky start
```

Use `chunky pause` and `chunky continue` as needed.

## Choose a size

A radius of 3000 blocks suits a small community. Bigger areas take much longer and use more disk, so check your free space. Set a world border to the same size:

```text
worldborder set 6000
```
