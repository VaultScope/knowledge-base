---
icon: bun
related: runtimes/your-code
ref: Bun documentation | https://bun.sh/docs
---

# Bun

## Run your app

Upload your code, set `MAIN_FILE` under **Startup** and start. `bun install` runs on each start.

```ts
Bun.serve({
  hostname: '0.0.0.0',
  port: process.env.SERVER_PORT,
  fetch: () => new Response('Hello'),
});
```

## Common problems

### A native package fails

Some Node.js addons do not work with Bun. Try the [Node.js runtime](nodejs.md).
