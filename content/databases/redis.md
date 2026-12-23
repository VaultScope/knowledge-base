---
icon: redis
related: runtimes/your-code
ref: Redis documentation | https://redis.io/docs/latest/
---

# Redis

## Connect

Host and port are on the **Connect** card; the password is `SERVER_PASSWORD` under **Startup**.

```bash
redis-cli -h HOST -p PORT --askpass ping
```

```text
redis://:PASSWORD@HOST:PORT
```

The port is reachable from the internet, so keep a long random password.

## Common problems

### NOAUTH Authentication required

Send the password.

### Data lost or writes fail with OOM

Redis keeps data in memory. Set expiry times on cache keys, and choose a larger plan if the data itself is too big.
