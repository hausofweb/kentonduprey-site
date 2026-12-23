# @kduprey/admin

Admin dashboard built with [Next.js](https://nextjs.org/) (app router), [Clerk](https://clerk.com/) auth and [Tailwind CSS](https://tailwindcss.com/).

## Scripts

Run with `pnpm --filter @kduprey/admin <script>`.

### Build and dev

- `dev` – start the dev server on port 3401
- `build` – bundle the app for production
- `start` – serve the production build
- `analyze` – analyze the bundle with [@next/bundle-analyzer](https://www.npmjs.com/package/@next/bundle-analyzer)

### Quality

- `typecheck` – check TypeScript types
- `lint` – run [Ultracite](https://www.ultracite.ai/) (oxlint + oxfmt) and Stylelint
- `lint:fix` – auto-fix lint and formatting issues with Ultracite
- `lint:stylelint` – run Stylelint on CSS files
- `jest` – run Jest tests
- `jest:watch` – run Jest in watch mode
- `test` – run `lint`, `typecheck` and `jest`

### Storybook

- `storybook` – start the Storybook dev server on port 6006
- `storybook:build` – build a static Storybook to `storybook-static`
