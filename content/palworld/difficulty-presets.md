---
related: palworld/settings, palworld/admin
ref: Palworld: configuration parameters | https://docs.palworldgame.com/settings-and-operation/configuration/
---

# Make Palworld easier or harder

Change these in `PalWorldSettings.ini` as described under [Change world settings](settings.md).

## A relaxed server

```ini
ExpRate=2.000000,PalCaptureRate=1.500000,CollectionDropRate=2.000000,DeathPenalty=None
```

## A harder server

```ini
ExpRate=0.800000,PalDamageRateAttack=1.500000,PlayerDamageRateDefense=1.500000,DeathPenalty=All
```

These are parts of the long `OptionSettings=(...)` line. Change the matching entries in place; do not add a second line.

## Player against player

`bIsPvP=True` alone is not enough; see the PvP page in Pocketpair's documentation before switching it on.
