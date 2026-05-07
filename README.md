# AI Spend Audit

AI Spend Audit is a free web app for startup founders and engineering managers who want a quick second opinion on their AI tool spend. Users enter their AI stack, seats, spend, team size, and use case, then receive an instant savings audit with shareable results and a Credex consultation path for high-savings cases.

Live URL: _to be added after deployment_

## Screenshots

_To be added after the working app is deployed._

## Quick Start

```bash
npm install
npm run dev
npm test
```

## Decisions

1. **Next.js + TypeScript:** Chosen for fast full-stack shipping, type safety, dynamic Open Graph pages, and straightforward Vercel deployment.
2. **Hardcoded audit rules:** The assignment asks for finance-defensible math, so deterministic rules will drive the audit while AI only writes the personalized summary.
3. **Email after value:** The product will show savings first, then capture email, matching the required user flow and reducing form abandonment.
4. **Public share pages with private fields stripped:** Shared audit URLs will show tools and savings while keeping email and company details out of public results.
5. **Start narrow before bonuses:** The MVP has six required features, so PDF export and widgets stay out of scope until the core flow works end-to-end.

