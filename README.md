# edutek-website

Public snapshot of the marketing website of [Edutek](https://edutek.io), an LMS SaaS for
training centres, schools and enterprises. Built with Next.js 12, Tailwind CSS and i18n
(Vietnamese / English).

> This repository is a **cleaned snapshot**. The product itself (LMS, tenant admin, billing, payment
> integrations) is not part of it. Customer logos, testimonials and internal endpoints have been removed.

## What is included

- Landing page (hero, features, solutions, product overview)
- FAQ, Privacy policy, Terms and conditions, Terms of service
- News / blog pages (they read from a backend that you provide, see below)
- Vietnamese and English locales (`locale/vi.js`, `locale/en.js`)

## Getting started

Requirements: Node.js 16–20 recommended (the project uses Next.js 12; on Node ≥ 17 build with
`NODE_OPTIONS=--openssl-legacy-provider`).

```bash
cp .env.example .env.local   # fill in your own values
npm install --legacy-peer-deps
npm run dev                  # http://localhost:3223
npm run build && npm start
```

### Environment variables

See [`.env.example`](./.env.example). All values are `NEXT_PUBLIC_*` (visible in the browser).
Without a backend, the landing page, FAQ and legal pages work; the news pages need an API that
exposes `GET /diary/getAll` and `GET /categories`.

Contact details in the locale files (`contact@example.com`, `(+84) 000 000 000`) are placeholders:
replace them with your own.

## Project structure

```
components/   shared UI (layout, header, footer, cards, modals)
modules/      page sections (Home, News, Footer)
pages/        Next.js routes
locale/       vi / en translations
public/       images and icons
styles/       SCSS + Tailwind entry
```

## License

[MIT](./LICENSE) © 2019–2026 Edutek Technology Joint Stock Company.
The Edutek name and logo are trademarks of Edutek and are not covered by the MIT license.
