---
related: minecraft/problems, general/backups
ref: PaperMC: Java versions | https://docs.papermc.io/paper/getting-started/
---

# Change the Minecraft or Java version

## Change the Minecraft version

1. Back up your world. Newer versions convert it, and you cannot go back.
2. In the panel, open **Startup** and set the version, for example `1.21.4`.
3. Select **Reinstall** in the dashboard.
4. Update your plugins or mods to builds for that version.

## Change the Java version

Under **Startup**, choose the Java image and restart. New servers may start on the newest Java, which old Minecraft versions and many mods cannot use.

| Minecraft | Java to select |
|---|---|
| 1.20.5 and newer | Java 21 or newer |
| 1.18 to 1.20.4 | Java 17 |
| 1.17 | Java 16 or 17 |
| 1.16.5 and older with mods | Java 8 |

The error `UnsupportedClassVersionError` means the selected Java is too old. Crashes inside Forge or a mod on a new Java usually mean it is too new.
