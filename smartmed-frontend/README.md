# SmartMed Frontend — Premium UI

React + Vite + React Router + plain CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo batch numbers

- `PCM2026A01`
- `CTZ2024B12`
- `VTC2026C09`

## Included features

- Premium responsive homepage and navigation
- About section navigation from every page
- Medicine batch lookup and result display
- Valid / expired / near-expiry / not-found status indicators
- Batch registration form with date validation
- Demo batch registrations stored in browser localStorage
- Mobile navigation and responsive layouts

## Important

This remains a frontend demonstration. Verification uses the sample records in `src/data/medicines.js`. Batch registrations are stored only in the current browser's localStorage. It is not connected to a manufacturer, backend API, or MongoDB and must not be treated as proof of medicine authenticity.
