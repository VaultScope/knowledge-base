---
related: minecraft/settings
ref: Minecraft Wiki: server.properties | https://minecraft.wiki/w/Server.properties
---

# Give players a resource pack

The server can offer a texture or sound pack when players join.

## Set it up

1. Upload your pack `.zip` somewhere with a **direct** download link.
2. In `server.properties`, set:

```properties
resource-pack=https://example.com/pack.zip
resource-pack-sha1=
require-resource-pack=false
```

3. Restart.

## The checksum

With the SHA-1 set, players download the pack again only when it changes.

```powershell
(Get-FileHash pack.zip -Algorithm SHA1).Hash.ToLower()
```

## Players see a download error

The link must download the file itself, not a web page, and the pack must match the game version.
