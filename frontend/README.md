This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Portfolio chatbot

The chat UI calls the Django `POST /api/ask_portfolio/` endpoint. The default API
URL is `https://my-portfolio-k9q5.onrender.com`; set `NEXT_PUBLIC_DJANGO_API_URL`
in `frontend/.env` to override it (for example, `http://localhost:8000`). Public
Next.js environment variables take effect when the frontend is built.

Set `GROQ_API_KEY` in `backend/.env` for local development and in the Render
service environment for production. Never put this key in a `NEXT_PUBLIC_`
variable. `GROQ_MODEL` optionally overrides the default `openai/gpt-oss-20b`;
choose a text model available to the same Groq account. Local `.env` values do
not override environment variables set by the host.

Run the backend with `python manage.py runserver` from `backend`, after installing
`requirements.txt`. Run `python manage.py test myproject` there for API regression
tests. From `frontend`, run `npm test` (Node.js 22.6+), `npm run lint`, and
`npm run build` to check the client and production build.

After pushing `main`, check the connected Vercel and Render deployments. Both
services must finish deploying before verifying the full chatbot. The client
allows 90 seconds for a sleeping Render service to wake up; provider requests
have a 20 second timeout and return recoverable errors without provider details.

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
