---
icon: deno
related: runtimes/your-code
ref: Deno: permissions | https://docs.deno.com/runtime/fundamentals/security/
---

# Deno

## Run your app

Upload your code and set `JS_FILE` under **Startup**. The app starts with `deno run`.

```ts
Deno.serve(
  { hostname: '0.0.0.0', port: Number(Deno.env.get('SERVER_PORT')) },
  () => new Response('Hello'),
);
```

## Common problems

### NotCapable or a permission prompt

Deno blocks network and environment access unless allowed, and the start command cannot be given flags here. [Open a ticket](https://vaultscope.de/dashboard/support) with the message, or use the [Node.js](nodejs.md) or [Bun](bun.md) runtime.
