---
related: general/files-and-sftp, general/cannot-connect
ref: Domains and HTTPS | https://docs.vaultscope.de/ocd/domains
---

# Run your own code

These steps are the same for every runtime.

## Upload or clone

- **Upload** your files over [SFTP or the file manager](../general/files-and-sftp.md), or
- **Git**: for runtimes that offer `GIT_ADDRESS` under **Startup**, enter the repository URL (and `BRANCH`, `USERNAME`, `ACCESS_TOKEN` for private ones), then select **Reinstall** to clone it.

Use a token that can only read that one repository.

## Listen on the right port

A web app must listen on `0.0.0.0` and on the port in the `SERVER_PORT` environment variable. A fixed port such as 3000 will not receive traffic.

## Keep secrets out of the code

Put them in environment variables on the app, not in the repository.

## Read the console

Start errors, stack traces and your app's output appear there.
