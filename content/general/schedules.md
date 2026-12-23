---
related: general/backups, general/console-and-logs
ref: Cron expressions explained | https://crontab.guru
---

# Schedule restarts, backups and commands

A schedule runs tasks at set times, for example a restart every night.

## Create a restart schedule

1. In the panel, open **Schedules** and create one.
2. Enter the time. For 05:00 every day use minute `0`, hour `5`, and `*` for the rest.
3. Add a task with the action **Send power action** and choose **Restart**.
4. Run it once by hand to check it.

## Warn players first

Add command tasks before the restart with a time offset.

```text
say Restart in 5 minutes
save-all
```

These are Minecraft commands. Use the command your game understands.

## Times look wrong

Schedules use the panel's time zone, which may differ from yours. Check the next run time shown in the list.
