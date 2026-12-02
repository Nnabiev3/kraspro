# KrasPro GEO uniqueness audit

## Baseline

The audit rendered the public GEO page components with repository defaults. It extracted the main content, excluded quote form controls and compared sets of five-word shingles using Jaccard similarity. Each service had 27 routes and 351 pairs. The [baseline JSON](geo-uniqueness-baseline.json) lists the exact URLs in repeated sections, shared hero image groups, repeated metadata and repeated FAQ groups.

| Service | Mean | Maximum | Pairs above 0.25 | Pages using a shared hero | Titles in a city-only template |
|---|---:|---:|---:|---:|---:|
| Deck Building | 0.2986 | 0.3304 | 351 | 27 | 27 |
| Exterior Painting & Carpentry | 0.2423 | 0.2845 | 85 | 27 | 27 |
| Window & Door Renewal | 0.3109 | 0.3453 | 351 | 27 | 27 |
| Historic Window Restoration | 0.2500 | 0.2894 | 219 | 27 | 27 |
| House Restoration | 0.2360 | 0.2767 | 9 | 27 | 27 |
| Kitchen Remodeling | 0.1904 | 0.2127 | 0 | 27 | 27 |
| Basement Remodeling | 0.1688 | 0.1863 | 0 | 27 | 27 |
| Power Washing | 0.1612 | 0.1811 | 0 | 27 | 27 |
| Bathroom Remodeling | 0.2966 | 0.3130 | 351 | 27 | 27 |
| Christmas Light Installation | 0.2462 | 0.2702 | 142 | 27 | 26 |

| Repeated section | Pages |
|---|---:|
| Deck Building work gallery | 27 |
| Window & Door Renewal work gallery | 27 |
| How Your Kitchen Remodel Works | 27 |
| How Your Basement Remodel Works | 27 |
| How the Wash Goes | 27 |
| Bathroom Remodeling work gallery | 27 |
| How Your Bathroom Remodel Works | 27 |
| How Seasonal Light Installation Works | 27 |

The baseline had no descriptions that differed by city name alone. Kitchen Remodeling's maximum similarity was already below 0.25 because its local copy diluted the repeated process, quote and navigation sections. The shared process, hero image and title template were visible on all 27 kitchen routes. Pricing blocks were already removed in the working tree when the audit started.

## Kitchen Remodeling

| Service | Pages rewritten | Maximum Jaccard | Pages with noindex | Illustrations generated |
|---|---:|---:|---:|---:|
| Kitchen Remodeling | 27 | 0.0369 | 3 | 27 |

Mean similarity is 0.0269. The closest pair is Hanover and Severn. All 351 pairs passed. The shortest measured body has 543 words and introductions range from 62 to 76 words. The audit found zero repeated full sections, metadata templates or FAQ questions within the service. Each hero uses its own 412 × 412 WebP illustration. All 27 files total 955,594 bytes.

The following routes have a canonical to themselves and remain open to visitors. They are excluded from the sitemap pending stronger local housing and property access documentation.

| Route | Research gap |
|---|---|
| `/kitchen-remodeling-parkton-md` | Parkton-specific housing stock and examples of lot or driveway configurations |
| `/kitchen-remodeling-phoenix-md` | Phoenix-specific housing stock and a documented neighborhood context for yard-entry layouts |
| `/kitchen-remodeling-sparks-md` | Evidence about housing across Sparks beyond individual historic properties |

Dedicated fact lists are present for Baltimore, Bel Air, Catonsville, College Park, Columbia, Dundalk, Mount Airy and Westminster. Pikesville and Towson retain their earlier city research. The other city fact lists are pending. Descriptions of particular house layouts and delivery constraints on the kitchen pages are framed as planning scenarios where the evidence does not establish a town-wide housing pattern.

## Reproduce the audit

```bash
node scripts/uniqueness-audit.cjs --source
npm run check:geo
node scripts/uniqueness-audit.cjs --source --strict=all
```

`npm run check:geo` enforces Kitchen Remodeling in local builds and the deployment workflow. The full strict scan includes the nine services pending the same editorial and photo work and reports their failures. A running preview or site can also be audited by passing its base URL in place of `--source`. A source audit checks repository content and does not include published Cloudflare D1 overrides.
