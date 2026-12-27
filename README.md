# Nitro Rush website

Landing page, contact form and privacy policy for the Nitro Rush Android game. Built with Next.js.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

- App name, version, support email and Play Store link and social links: `app/lib/site.ts`. An empty store link shows "Coming soon".
- The privacy policy in `app/privacy/page.tsx` must match `src/screens/PrivacyScreen.tsx` in the game.
- The site sets no cookies and loads nothing from other domains. The contact form posts to HubForm from the server (`app/actions/contact.ts`).
- The form needs the HubForm secret key in the `HUB` environment variable: `.env.local` on your computer, and Settings > Environment Variables on Vercel. Never give it a `NEXT_PUBLIC_` name.
