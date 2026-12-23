---
related: general/files-and-sftp, general/backups
ref: File Browser | https://filebrowser.org
---

# FileBrowser: your own web drive

## First sign-in

Open the app's console on the **first** start. File Browser prints the username `admin` and a generated password. Sign in and change it under **Settings → Profile**.

## Add users

Under **Settings → User Management**, create an account per person with its own folder and permissions. Do not share the admin account.

## Share a file

Select it, choose **Share** and set an expiry.

## Common problems

### Where are my files?

In `data/`. Files you upload over SFTP into `data/` show up in the web interface.

### I lost the admin password

[Open a ticket](https://vaultscope.de/dashboard/support) before reinstalling. Do not delete `data/filebrowser.db` unless you accept losing all users and shares.
