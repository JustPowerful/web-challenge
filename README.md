# Google Ctrl-F Challenge (local)

This repository is a small Next.js app containing intentionally hidden flags and client-side challenges across three difficulty levels: Easy, Medium, Hard.

How to run

1. Install dependencies (you have Bun/Node — the project uses Next):

```bash
npm install
npm run dev
```

2. Open http://localhost:3000 and click a difficulty.

What I added

- `app/easy` — five easy challenges:

  - flag in a data attribute (inspect element)
  - hidden H1 via CSS
  - base64-encoded flag set in a client JS variable (`window.easyFlagB64`)
  - `/flag` route that displays a flag
  - flag stored in `localStorage`

- `app/medium` — four medium challenges:

  - cookie flag
  - token in `localStorage` (base64 payload contains the flag)
  - a button that shows the flag only on odd clicks
  - a paragraph positioned off-screen (left: -100%) containing the flag

- `app/hard` — three hard-ish challenges / templates:
  - A placeholder `public/secret.wasm` binary that contains printable bytes with `FLAG{...}` inside. Fetch and scan the binary as an ArrayBuffer.
  - A mock AES challenge where pieces are split across `public/aes.part1.js` and `public/aes.part2.js` (you can extend to a real PBKDF2/AES-GCM challenge later).
  - A service worker at `public/sw.js` that replies with a secret when it receives the correct `postMessage` handshake.

Notes and next steps

- The hard AES challenge is a minimal starter — if you want a true AES-GCM + PBKDF2 variant, I can:

  - generate a real ciphertext server-side and embed only the ciphertext and IV here,
  - split the salt across two script files so the solver must reconstruct it.

- I intentionally kept the examples transparent and small so you can read and extend them. If you want, I can harden them (obfuscate, add build-time generation, create a binary WASM file) or add tests.

Enjoy! Try the pages and open DevTools (Elements, Sources, Network, Application) to find the flags.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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
