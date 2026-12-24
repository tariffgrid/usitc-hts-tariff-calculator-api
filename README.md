[![M8ven Score](https://m8ven.ai/badge/mcp/tariffgrid-usitc-hts-tariff-calculator-api-9ek8z4?v=5504c3d04686efacf1e8d663ea43b935)](https://m8ven.ai/mcp/tariffgrid-usitc-hts-tariff-calculator-api-9ek8z4?s=readme)


# TariffGrid — Regulatory, Trade & Compliance DaaS for AI Agents

Structured, machine-readable **Data-as-a-Service (DaaS)** APIs powered by authoritative U.S. government registries. Built for **AI agents (MCP), supply-chain platforms, importers, compliance teams, and financial automation**.

**Zero scraping fragility · Standardized JSON/CSV · Pay-per-record pricing · Native MCP & REST API**

---

## Live Production Data Feeds

| Data Product | Source Registry | Coverage | Pricing (from / 1K rows) | Endpoint |
| --- | --- | --- | --- | --- |
| **USITC HTS Tariff & Duty Feed** | `hts.usitc.gov` · `federalregister.gov` | HS codes, duty rates, MPF estimates, Section 301 & CBP notices | `$3.00` | [Run on Apify](https://apify.com/tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed) |
| **US CPSC Product Safety Recalls** | `saferproducts.gov` | Consumer product recalls, hazards, brands, remedies, country of origin | `$3.00` | [Run on Apify](https://apify.com/tariffgrid/us-cpsc-consumer-product-safety-recalls-scraper) |
| **US FDA Recalls & Enforcement** | `api.fda.gov` | Food, drug & medical device recalls (Class I/II/III) | `$3.00` | [Run on Apify](https://apify.com/tariffgrid/us-fda-recalls-enforcement-scraper-food-drug-device) |
| **SEC EDGAR Company Filings** | `data.sec.gov` | Live 10-K, 10-Q, 8-K & Form 4 insider trading filings | `$4.00` | [Run on Apify](https://apify.com/tariffgrid/sec-edgar-company-filings-scraper-10-k-10-q-8-k-form-4) |
| **USASpending GovCon Awards** | `api.usaspending.gov` | Federal contracts, agencies, recipients, dollar values & NAICS | `$4.00` | [Run on Apify](https://apify.com/tariffgrid/usaspending-federal-contracts-govcon-awards-scraper) |

> **Coming Jan 2027:** Shopify Store Catalog, Pricing & Stock JSON Feed *(tested, awaiting next Apify publishing slot)*.

---

## Quick Start — REST API (`cURL`)

```bash
curl -X POST "https://api.apify.com/v2/acts/tariffgrid~usitc-hs-code-lookup-tariff-duty-calculator-trade-feed/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "mode": "both",
    "keywords": ["6109", "8507"],
    "unitValueUsd": 10,
    "quantity": 100,
    "maxResultsPerKeyword": 15,
    "federalRegisterTerm": "tariff"
  }'
```

## JavaScript / Node.js

```javascript
const res = await fetch(
  'https://api.apify.com/v2/acts/tariffgrid~us-cpsc-consumer-product-safety-recalls-scraper/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN',
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recallDateStart: '2026-01-01',
      keyword: 'battery',
      maxResults: 25,
    }),
  }
);
const recalls = await res.json();
console.log(recalls);
```

## Python

```python
import requests

url = "https://api.apify.com/v2/acts/tariffgrid~sec-edgar-company-filings-scraper-10-k-10-q-8-k-form-4/run-sync-get-dataset-items"
params = {"token": "YOUR_APIFY_TOKEN"}
payload = {
    "tickers": ["AAPL", "NVDA", "MSFT"],
    "formTypes": ["4", "8-K"],
    "maxFilingsPerTicker": 15,
}
data = requests.post(url, params=params, json=payload).json()
print(data[:3])
```

## Connect to AI Agents (MCP Server)

All live TariffGrid feeds are available via Apify's official MCP server (`mcp.apify.com`) for **Claude, Cursor, Windsurf, ChatGPT, n8n, Zapier & Make**:

```json
{
  "mcpServers": {
    "tariffgrid-apify": {
      "url": "https://mcp.apify.com/?actors=tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed,tariffgrid/us-cpsc-consumer-product-safety-recalls-scraper,tariffgrid/us-fda-recalls-enforcement-scraper-food-drug-device,tariffgrid/sec-edgar-company-filings-scraper-10-k-10-q-8-k-form-4,tariffgrid/usaspending-federal-contracts-govcon-awards-scraper"
    }
  }
}
```

---

## License

MIT — Client examples and integration guides are open source. Data feeds run via TariffGrid on Apify.
