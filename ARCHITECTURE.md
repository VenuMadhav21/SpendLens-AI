# Architecture

```mermaid
flowchart TD
  A[Visitor] --> B[Spend input form]
  B --> C[Client-side persisted draft]
  B --> D[Audit API route]
  D --> E[Deterministic audit engine]
  E --> F[LLM summary API]
  F --> G[Templated fallback if AI fails]
  E --> H[Audit result record]
  G --> H
  H --> I[Results page]
  I --> J[Lead capture]
  J --> K[Database]
  J --> L[Transactional email]
  I --> M[Public share URL + Open Graph tags]
```

## Data Flow

A user enters tools, plans, monthly spend, seats, team size, and primary use case. The form persists locally so refreshes do not wipe progress. On submit, the audit engine compares each entry against current pricing data and deterministic usage-fit rules, produces per-tool recommendations, calculates monthly and annual savings, and requests a short AI summary. If the AI call fails, a templated summary is shown instead. The user can then save the report through lead capture, and the public share page exposes only non-identifying audit details.

## Stack Choice

Next.js with TypeScript is the default stack because the assignment needs a polished React frontend, API endpoints, dynamic metadata for share pages, CI-friendly tests, and a simple deployment path. TypeScript reduces mistakes in pricing and savings logic, which is the most important part of the product.

## Scaling to 10k Audits per Day

For 10k audits per day, I would move audit persistence and lead capture into a managed Postgres database with indexes on audit id, created date, and lead status. I would queue transactional emails, cache vendor pricing, add server-side rate limits by IP and email hash, and keep the audit engine stateless so API routes can scale horizontally.

