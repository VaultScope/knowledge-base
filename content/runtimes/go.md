---
icon: go
related: runtimes/your-code
ref: Go: environment variables | https://pkg.go.dev/cmd/go#hdr-Environment_variables
---

# Go

## Upload a built program

Building on your computer is the reliable way and works with any Go version:

```bash
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o app .
```

In PowerShell:

```powershell
$env:CGO_ENABLED='0'; $env:GOOS='linux'; $env:GOARCH='amd64'; go build -o app .
```

Upload `app`, set `EXECUTABLE` to `app` under **Startup** and start. Listen on `":" + os.Getenv("SERVER_PORT")`.

## Common problems

### Permission denied

In the file manager, give the file execute permission (`755`).

### No such file or directory, although the file exists

It was built for the wrong system or with CGO. Build with the command above.
