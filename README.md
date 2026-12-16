# TiraiPay — Privacy Made Easy for Indonesia, on BNB Chain

**BNB Privacy Hackathon · AnomaPay track ("Onchain Privacy Made Easy")**

**Live demo:** https://muse-agent-sol.github.io/tiraipay/

*Tirai* is Indonesian for "curtain". TiraiPay pulls the curtain over on-chain
payments for everyday Indonesian users — freelancers, creators, UMKM merchants,
and small teams paying salaries — using AnomaPay's shielded transfers on BNB Chain.

## The problem

On BNB Chain, anyone can open an explorer and read your balance and full
transfer history. For a freelancer, that exposes their rates and total income.
For a merchant, competitors can watch daily revenue. For a team, salary
structures become public. Privacy tooling exists, but it is explained in
cryptographer English, which is exactly why ordinary users never touch it.

## What TiraiPay does

A single-page web app, in plain Bahasa Indonesia, that makes shielded payments
understandable in under two minutes:

1. **Three-step explainer** — Deposit (mint) → Private Transfer → Withdraw
   (burn), translated into everyday language ("Masukkan ke Tirai", "Kirim
   Privat", "Tarik Keluar").
2. **Public vs. hidden comparison table** — an honest side-by-side of what an
   explorer shows for a normal transfer versus a shielded AnomaPay transfer,
   including the honest caveat that deposits/withdrawals at the pool edge are
   visible events that simply cannot be linked to each other.
3. **Step-by-step interactive simulator** — enter sender, receiver, and amount;
   watch each step annotate exactly what the public sees and what stays hidden.
4. **Real Pay Address generation** — a button that runs the official
   `@anomaorg/anoma-app-sdk` (v2.0.1) in the browser:
   `createUserKeyring()` + `getPayAddressFromKeyring()` +
   `isValidPayAddress()`. The keyring is generated locally, never transmitted,
   never stored.

## Honesty note (what is real vs. simulated)

- **Real:** keyring + Pay Address generation, using the official Anoma SDK
  bundled for the browser. Verified locally: generated Pay Addresses are
  184 characters and pass the SDK's own `isValidPayAddress()` check.
- **Simulated:** the deposit → private transfer → withdraw flow is an
  educational simulation, clearly labelled as such in the UI. Real shielded
  transfers require Anoma Pay backend/indexer access (credentials from
  Heliax), which we do not yet have. No funds move in this demo, and the page
  says so.

This matches the track brief: AnomaPay explicitly welcomes technical builds,
LLM-assisted projects, and non-code entries that make onchain privacy easier
to use or understand. TiraiPay is the understanding layer, with a real SDK
integration at its core and a clear path to full transfers once backend access
is granted.

## Run it

No build step for the site itself — it is static HTML/CSS/JS:

```bash
npx serve .        # or any static file server
# open http://localhost:3000
```

The SDK bundle (`assets/sdk.bundle.js`, ~345 KB) is prebuilt and committed so
the site deploys as-is to any static host. To rebuild it:

```bash
npm install
npm run build:sdk  # esbuild bundle of src/sdk-entry.js with a Buffer shim
npm run test:sdk   # Node check: generate keyring + Pay Address, validate it
```

## Project structure

```
index.html            The whole app (UI + simulator, Bahasa Indonesia)
assets/sdk.bundle.js  Prebuilt browser bundle of @anomaorg/anoma-app-sdk
src/sdk-entry.js      SDK entry point (exposes window.TiraiSDK)
src/shim.js           Buffer/process shim for the browser bundle
test-sdk.mjs          Node smoke test for keyring + Pay Address generation
docs/                 Video pitch script, X post draft, submission checklist
```

## Roadmap

1. Obtain Anoma Pay backend/indexer credentials from Heliax; wire the
   simulator steps to real mint/transfer/burn on BNB Chain.
2. Passkey-derived keyrings (`createUserKeyringFromPasskey`) so users never
   handle seed material.
3. QR codes for Pay Addresses and Indonesian e-wallet-style UX patterns
   (the mental model local users already have from QRIS).

## Built with

- [`@anomaorg/anoma-app-sdk`](https://docs.anoma.net/getting-started) v2.0.1
- Vanilla HTML/CSS/JS (zero framework, instant load on low-end phones)
- esbuild for the SDK browser bundle

Privacy is not about hiding wrongdoing. It is a basic right — the envelope
around your letter. TiraiPay puts that envelope on BNB Chain payments, in the
language its users actually speak.
