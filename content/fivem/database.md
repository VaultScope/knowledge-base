---
icon: fivem
related: databases/mariadb, fivem/frameworks
ref: oxmysql | https://overextended.dev/oxmysql
---

# Connect FiveM to a database

Most roleplay scripts store players and vehicles in MariaDB.

## Set it up

1. Order a [MariaDB app](../databases/mariadb.md).
2. Download `oxmysql` into `resources/`.
3. In `server.cfg`, above the resources that use it:

```text
set mysql_connection_string "mysql://USER:PASSWORD@HOST:PORT/DBNAME"
ensure oxmysql
```

4. Import any `.sql` file a script includes, then restart.

```bash
mariadb -h HOST -P PORT -u USER -p DBNAME < script.sql
```

## Cannot connect

Check host, port and password, and percent-encode special characters in the password.
