# VaultScope knowledgebase

How-to guides and fixes for the games and apps you can run on VaultScope.

Published at **https://kb.vaultscope.de**.

## Contributing

Article contributions are welcome: corrections, clearer wording and new guides. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The rest of the repository is maintained by VaultScope only.

For help with your own server or account, [open a ticket](https://vaultscope.de/dashboard/support) instead.

## Run it locally

Node.js 22 or newer:

```bash
npm ci
npm run dev      # http://localhost:4001, rebuilds on changes
npm run build    # writes dist/ and reports broken links
```

## Layout

| Path | Content |
|---|---|
| `content/` | The articles, in Markdown |
| `src/nav.mjs` | Categories and page order |
| `src/site.mjs` | Name and address of this site |
| `src/` | The site generator |

The build also writes `sitemap.xml`, `robots.txt`, social preview tags, structured data and a share image per page.

The generator in `src/` is shared with [VaultScope/documentation](https://github.com/VaultScope/documentation), for the platform documentation. A change to it has to be made in both.

## Deploy (VaultScope)

`npm run deploy` builds and uploads to Cloudflare Workers (`wrangler.jsonc`). Sign in once with `npx wrangler@4 login`.

## Licence

Copyright (c) 2026 VaultScope. All rights reserved. The source is public for reading and for article contributions; it is **not open source**. See [LICENSE](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).

Contact: opensource@vaultscope.de
