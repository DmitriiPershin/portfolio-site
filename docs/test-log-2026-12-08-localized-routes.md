# Localized portfolio routes — 2026-12-08

Scope: path-based Russian and English portfolio and CV, legacy redirects, removal of language switching, localization of share URLs. PDF files are not regenerated.

## Verified

- Runtime revision: `e8509b0bb3cdf68fae2f6dff3cc7c65bdcb134b5`, pushed to GitHub `main`.
- `npm run build`: zero errors, warnings or hints. Railway also completed the build and passed `/api/health`.
- `npm test -- --workers=4`: 152 passed, 31 intentional skips, zero failures locally.
- `PORTFOLIO_BASE_URL=https://pershindmitrii.com npm test -- --workers=4`: 152 passed, 31 intentional skips, zero failures. All eight PDF hashes match the manifest.
- Visually checked portfolio and CV headers at 390px and 1440px. HTTPS checks passed for all four locale URLs on both the custom and Railway fallback domains. Confirmed the same-language links, absence of the switcher, canonical URLs and legacy redirect.
- [Railway deployment](https://railway.com/project/d2069e58-6cb0-4c01-a7af-192ec1c9596f/service/d8306ab0-1f51-4de6-a7d9-4291c97f8c3e?id=0bbf4b81-cea4-41e1-ba17-bd37848ebae0): `SUCCESS`.

No PDF, asset or dependency bytes changed. Install still reports dependency advisories; separate triage remains in [Bugs](../Bugs.md). Product review: open both links and follow CV and back (see [checks](../checks.md#locale-routing--2026-12-08-current)).
