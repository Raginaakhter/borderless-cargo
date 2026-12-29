# Borderless Cargo website

Frontend only: Next.js, TypeScript, Tailwind CSS and Motion.

```
npm run dev      # work on it at http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where to change things

| What | File |
| --- | --- |
| Phone, email, addresses, WhatsApp, social links | `src/data/site.ts` |
| Photos | `src/data/images.ts` |
| Prices, fees, exchange rate, cities | `src/lib/pricing.ts` |
| Accepted and restricted items, service pages | `src/data/services.ts` |
| Reviews, questions, policies | `src/data/reviews.ts`, `faqs.ts`, `policies.ts` |
| Brand colours | top of `src/app/globals.css` |
| Backend connection | `src/lib/api.ts` |

Anything marked `SAMPLE` must be replaced before launch.
Set `NEXT_PUBLIC_SITE_URL` to the real domain before building.
