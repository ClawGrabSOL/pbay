# pbay

A marketplace where everything is priced in **$PUMP**. Browse, bid, and buy from sellers worldwide — settled on-chain.

## What it is

- Marketplace front-end (eBay-style layout pattern, original markup + styling)
- All prices quoted in **$PUMP** with USD reference equivalents
- Auctions, Buy It Now, Make Offer flows
- Watchlist, cart, item detail modal, search, filters, sort, pagination

## Stack

Pure static site — no build step.

- `index.html` — markup
- `styles.css` — pbay green theme (`#7AC142`)
- `app.js` — listings, deals, cart, watchlist, modals, search, $PUMP/USD ticker
- `public/logo.png` — primary wordmark / favicon
- `public/logo-2.png` — alt outlined-b wordmark

Product photography is loaded from [Unsplash](https://unsplash.com) — royalty-free.

## Run locally

```bash
python -m http.server 8766
# then open http://localhost:8766
```

Or double-click `index.html`.

## Roadmap

- Real Solana wallet connect (Phantom / Solflare / Backpack)
- Token-2022 escrow for buyer protection
- Seller onboarding + KYC-light flow
- Real listing CRUD with image upload
- $PUMP/USD price oracle

## License

MIT
