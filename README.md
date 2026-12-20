# USITC HS Code Lookup, Tariff Duty Calculator & Trade Feed

Get live **10-digit U.S. Harmonized Tariff Schedule (HTS)** codes, General/Special (FTA) duty rates, estimated **customs duty + Merchandise Processing Fee (MPF)**, and real-time **Federal Register** tariff notices (CBP, USTR, USITC, ITA) in clean JSON or CSV.

> **Live Hosted API & MCP Tool:** [Run on Apify Store](https://apify.com/tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed)

## Features
- **Live official government sources:** Queries `hts.usitc.gov` and `federalregister.gov` directly (no stale CSV dumps).
- **Heading-scoped duty inheritance:** Resolves USITC indent hierarchies without cross-heading rate leaks.
- **Built-in MPF & duty math:** Calculates per-unit duty, formal-entry MPF (0.3464%, $32.71 min / $634.62 max), and total shipment exposure.
- **AI Agent & MCP Ready:** Works out of the box with Cursor, Claude, n8n, and the Apify MCP Server.

## Quick Run via Apify API (cURL)
```bash
curl -X POST "https://api.apify.com/v2/acts/tariffgrid~usitc-hs-code-lookup-tariff-duty-calculator-trade-feed/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "mode": "both",
    "keywords": ["6109", "8507"],
    "unitValueUsd": 12.5,
    "quantity": 500,
    "maxResultsPerKeyword": 15,
    "federalRegisterTerm": "tariff"
  }'
```

## Example MCP Server Config
Point your MCP client to the hosted Apify MCP Server with Actor ID:
`tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed`

## Common 4-Digit HTS Headings
- `6109` — Cotton & knit t-shirts / tank tops
- `8507` — Lithium-ion & lead-acid storage batteries
- `6203` — Men's/boys' woven suits, trousers & jackets
- `8471` — Computers, laptops & data processing units
- `7616` — Aluminum parts & articles

---
Built by **TariffGrid** · [Try on Apify Store](https://apify.com/tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed)
