# @kduprey/cms

[Sanity Studio](https://www.sanity.io/studio) embedded in a [Next.js](https://nextjs.org/) app.

## Scripts

Run with `pnpm --filter @kduprey/cms <script>`.

### Build and dev

- `dev` – start the dev server on port 3402
- `build` – bundle the app for production
- `start` – serve the production build
- `analyze` – analyze the bundle with [@next/bundle-analyzer](https://www.npmjs.com/package/@next/bundle-analyzer)

### Quality

- `typecheck` – check TypeScript types
- `lint` – run [Ultracite](https://www.ultracite.ai/) (oxlint + oxfmt)
- `lint:fix` – auto-fix lint and formatting issues with Ultracite
- `test` – run `lint` and `typecheck`

### Content migrations

See [migrations/README.md](migrations/README.md).

- `migration:create` – scaffold a new migration
- `migration` / `migration:prod` – dry-run all migrations against staging / production
- `migration:live` / `migration:live:prod` – run all migrations against staging / production

### Datasets

- `pullContent` – copy the production dataset into staging
- `publishContent` – copy the staging dataset into production
