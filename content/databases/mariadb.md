---
icon: mariadb
related: general/backups, fivem/resources
ref: MariaDB documentation | https://mariadb.com/kb/en/
---

# MariaDB (MySQL compatible)

## Connect

Host and port are on the **Connect** card. Database, user and password are the ones set at order time, shown under **Startup**.

```bash
mariadb -h HOST -P PORT -u USER -p DBNAME
```

```text
mysql://USER:PASSWORD@HOST:PORT/DBNAME
```

The port is reachable from the internet, so keep a long random password.

## Back up and restore

```bash
mariadb-dump -h HOST -P PORT -u USER -p DBNAME > backup.sql
mariadb -h HOST -P PORT -u USER -p DBNAME < backup.sql
```

## Common problems

### Access denied

Check the user name, password and database name. Passwords with special characters must be percent-encoded in a connection string.

### Can't connect

Use the assigned port, not 3306, and use the host name rather than `localhost`.
