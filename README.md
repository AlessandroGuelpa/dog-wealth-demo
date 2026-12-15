# Dog Wealth — Demo

[Live demo](https://dog-wealth-demo.vercel.app/)

An interactive dashboard comparing activity and recovery trends before and after the arrival of a dog. This portfolio edition uses synthetic data, not a real Garmin account.

## Architecture

- Vanilla JavaScript, HTML and CSS: responsive dashboard, date range, metric filters, charts, JSON import and descriptive wellbeing indicators.
- Node.js Vercel Function: `GET /api/garmin?start=YYYY-MM-DD&end=YYYY-MM-DD` validates the interval and returns daily synthetic wearable metrics with the same response shape as the production adapter.
- Stateless backend; no database, account credentials or API keys.

## Local development

```sh
npx vercel dev
```

Open the URL printed by the CLI. No environment variables are required. Deploy as a Vercel project with the included configuration.

## Limitations

All supplied metrics are synthetic; the dashboard is not medical advice. JSON imports are processed locally. The original production repository and personal data are not included.
