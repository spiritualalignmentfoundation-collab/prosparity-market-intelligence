# Prosparity Market Intelligence — Starter 0.1.0

A Cloudflare Pages-compatible starter for a private + public market-intelligence project.

## Included
- Responsive dashboard shell
- NIFTY 50, BANKNIFTY and SENSEX market selector
- 15-minute, 30-minute, 60-minute and daily horizon selector
- Probability, expected-range, options, market-driver, warning and record sections
- Explicit demo / no-live-data labels
- Cloudflare Pages Function status endpoint at `/api/status`

## Important data integrity rule
This starter intentionally does **not** invent prices, probabilities, options-chain values or trading signals. The display remains blank until a permitted data source and a tested calculation engine are connected.

## Run locally
You can open `public/index.html` directly in a browser, or use a local static server.

## Deploy to Cloudflare Pages
1. Create a GitHub repository named `prosparity-market-intelligence`.
2. Upload the contents of this folder to the repository root.
3. In Cloudflare, create a Pages project and connect that GitHub repository.
4. Set the build command to blank / none.
5. Set the build output directory to `public`.
6. Deploy.

The `functions/` folder is included for Cloudflare Pages Functions. Cloudflare Pages will deploy it as server-side routes when the repository is connected.

## Planned next stages
1. Add authenticated private data adapter. Never expose broker/API secrets in browser JavaScript.
2. Verify each provider's current API terms and exchange display/redistribution permissions.
3. Add public-data adapter only for data expressly licensed for the intended public display.
4. Build market-specific calculations and historical outcome resolver.
5. Record timestamped predictions and separately report backtest vs forward-test results.

## Initial architecture
- `public/`: public-facing static website
- `functions/`: Cloudflare Pages server-side endpoints
- private feed: separate authenticated route, never returned to public visitors
- public feed: independent source with confirmed public-display rights
- model: transparent, deterministic calculations; no fabricated AI confidence
