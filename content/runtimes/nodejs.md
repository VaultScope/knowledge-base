---
icon: nodedotjs
related: runtimes/your-code, general/cannot-connect
ref: Node.js documentation | https://nodejs.org/docs/latest/api/
---

# Node.js

## Run your app

1. Upload the code with `package.json`, without `node_modules`.
2. Set `MAIN_FILE` under **Startup**, default `index.js`. TypeScript files run too.
3. Start. Dependencies from `package.json` are installed on each start.

```js
import { createServer } from 'node:http';

createServer((req, res) => res.end('Hello'))
  .listen(process.env.SERVER_PORT, '0.0.0.0');
```

Choose the Node.js version under **Startup**.

## Common problems

### Cannot find module

Add the package to `dependencies` in `package.json`, not only `devDependencies`, and check the file name's upper and lower case.

### The app builds too slowly or runs out of memory

Build on your computer and upload the output.

### Discord bot goes offline

Read the console for the error and check that the token variable is set.
