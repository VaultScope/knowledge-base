---
accordion: yes
related: satisfactory/first-setup, satisfactory/mods, general/cannot-connect
---

# Satisfactory: common problems

## Connecting

### The server shows as offline in the Server Manager

Wait until the first start has finished; it downloads the game. Check that you used the port from the **Connect** card. Satisfactory also uses a second, reliable-messaging port, which is set up for you.

### Version mismatch

Update your game. The server updates when it starts, so restart it too. If you play the Experimental branch, set `SRCDS_BETAID` to `experimental` under **Startup** and reinstall.

## Running

### The server crashes after adding mods

Update or remove the last mod you added. Mods often need new builds after a game update.

### The game gets slow in a large factory

The server's load grows with the factory. Choose a larger plan, and keep the autosave interval reasonable.

### The files look broken after an update

Set `VALIDATE` to `1` under **Startup**, restart once, then clear it again.
