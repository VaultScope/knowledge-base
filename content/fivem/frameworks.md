---
icon: fivem
related: fivem/database, fivem/txadmin-and-admins
ref: ESX documentation | https://docs.esx-framework.org
ref: QBCore documentation | https://docs.qbcore.org
---

# Start a roleplay server (ESX or QBCore)

## Before you start

You need a [database](database.md) and [txAdmin](txadmin-and-admins.md#switch-on-txadmin) switched on.

## Install with a txAdmin recipe

1. Open txAdmin and run the setup.
2. Choose a popular recipe and pick ESX or QBCore.
3. Enter your database host, port, user, password and name.
4. Let it finish, then start the server from txAdmin.

## More than 32 players

Switch on OneSync in the server settings. More than 48 players needs a Cfx.re subscription.

## Performance

Add scripts a few at a time and watch `resmon` in the F8 console to spot heavy ones.
