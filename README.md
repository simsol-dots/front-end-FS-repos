# Better Auth social sign-in

A Next.js 16 sign-in screen using Better Auth with Google and GitHub OAuth.

## Local setup

Requires Node.js 22.13 or newer for the built-in SQLite driver.

1. Copy `.env.example` to `.env.local` and generate `BETTER_AUTH_SECRET` with `openssl rand -base64 32`.
2. Create a Google OAuth client and use this authorized redirect URI:
   `http://localhost:3000/api/auth/callback/google`
3. Create a GitHub OAuth App and use this authorization callback URL:
   `http://localhost:3000/api/auth/callback/github`
4. Add both client IDs and secrets to `.env.local`.
5. Initialize the local database with `npx auth@latest migrate`.
6. Start the app with `npm run dev` and open `http://localhost:3000`.

For production, set `BETTER_AUTH_URL` to the public application origin and update both providers with matching HTTPS callback URLs.

## Product catalog

Open `/products` to view the RTK Query-powered product catalog. It loads from `https://ishop.cheat.casa/api/v1/products` and displays the results in a shadcn Data Table with search, sorting, pagination, loading, error, and refresh states.

## Development

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
