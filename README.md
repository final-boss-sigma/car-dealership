# Acme Auto Landing Page

A responsive, production-ready marketing site for **Acme Auto**, built with Next.js 14, the App Router, and Tailwind CSS. The landing page showcases inventory highlights, financing programs, trade-in perks, customer testimonials, showroom hours, and a contact funnel tailored for car dealerships.

## Tech Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zod](https://zod.dev/) for shared validation
- [Nodemailer](https://nodemailer.com/) for optional email notifications

## Getting Started

### Prerequisites

- Node.js **18.18+** or **20+**
- npm (**10+** recommended)

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

The app is available at [http://localhost:3000](http://localhost:3000). Tailwind CSS and the App Router support hot reloads during development.

### Production Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Environment Variables

Create a `.env.local` file to configure runtime values. All variables are optional and include sensible fallbacks:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics / Tag Manager ID. When present, a tracking snippet is injected automatically. |
| `NEXT_PUBLIC_SITE_URL` | Public site domain used for metadata (include protocol, e.g., `https://example.com`; default: `https://acmeauto.example.com`). |
| `NEXT_PUBLIC_OG_IMAGE_URL` | Custom social preview image URL. |
| `ADDRESS` | Physical showroom address displayed throughout the page. |
| `MAPS_EMBED_URL` | Google Maps embed URL for the hours & map section. |
| `CONTACT_EMAIL` | Destination email address for contact form notifications. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL` | SMTP credentials used to deliver form submissions. If any piece is missing, the API responds with success without attempting delivery. |

## Contact API

`POST /api/contact`

- Validates payload with Zod on both client and server.
- Logs submissions on the server for observability.
- Sends an email via SMTP when `CONTACT_EMAIL` and SMTP credentials are provided.
- Always returns a JSON response with success or field level errors.

## Deployment

The project is Vercel-ready:

1. Configure environment variables in the Vercel dashboard.
2. Deploy via Git push or the Vercel CLI.
3. Optionally enable analytics by setting `NEXT_PUBLIC_GA_ID`.

## Accessibility & Performance

- Semantic headings and landmarks for screen readers.
- Tailwind-powered focus states on interactive elements.
- Lazy-loaded, optimized images via `next/image`.
- Metadata for SEO, Open Graph, and Twitter Cards.

## License

This project is provided as a foundation for Acme Auto marketing initiatives. Customize copy, imagery, and branding as needed.
