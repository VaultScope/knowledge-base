---
related: minecraft/settings, minecraft/problems
ref: spark profiler | https://spark.lucko.me
---

# Fix lag

## Find out what is slow

Run `tps` on Paper or Purpur. 20 is perfect; below 18 players notice. The **spark** plugin or mod shows what takes the time: run `spark profiler start`, wait a few minutes, then `spark profiler stop` and open the link.

## Quick wins

- Lower `view-distance` to 6 to 8 and `simulation-distance` to 4 to 6 in `server.properties`.
- Pre-generate the map with the **Chunky** plugin or mod, so exploring does not generate terrain live.
- Limit large mob farms and item piles.
- Remove plugins you do not use.
- Restart once a day with a panel **Schedule**.

## When to upgrade

If memory stays near the limit or the server reports `Can't keep up!` with few players, choose a larger plan.
