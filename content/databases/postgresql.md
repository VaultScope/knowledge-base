---
icon: postgresql
related: general/backups, runtimes/your-code
ref: PostgreSQL documentation | https://www.postgresql.org/docs/
---

# PostgreSQL

## Connect

Host and port are on the **Connect** card. Database name, username and password are under **Startup**.

```bash
psql "host=HOST port=PORT user=USER dbname=DBNAME"
```

Or as a connection string for your app:

```text
postgresql://USER:PASSWORD@HOST:PORT/DBNAME
```

The port is reachable from the internet, so keep a long random password.

## Back up and restore

```bash
pg_dump -h HOST -p PORT -U USER -Fc DBNAME > backup.dump
pg_restore -h HOST -p PORT -U USER -d DBNAME --clean backup.dump
```

## Common problems

### Connection refused

Use the assigned port, not 5432, and check the server is running.

### Password authentication failed

Copy the values from **Startup** again. Changing them there does not change the password of an existing database; use `ALTER USER` for that.
