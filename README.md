# TariffGrid — Live U.S. Trade, Compliance & Public Data APIs

Production-ready, live-queried APIs and AI-agent tools built directly on official U.S. government data sources (`hts.usitc.gov`, `federalregister.gov`, `api.fda.gov`, `api.usaspending.gov`, `saferproducts.gov`, and `data.sec.gov`).

> **Browse All Live APIs & MCP Tools:** [TariffGrid on Apify Store](https://apify.com/tariffgrid)

## Live APIs & Actors
| API / Actor | Official Source | Best For |
|---|---|---|
| **[USITC HS Code Lookup, Tariff Duty Calculator & Trade Feed](https://apify.com/tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed)** | `hts.usitc.gov` & `federalregister.gov` | 10-digit HTS codes, duty/FTA rates, MPF math & CBP/USTR notices |
| **[US FDA Recalls & Enforcement Scraper](https://apify.com/tariffgrid/us-fda-recalls-enforcement-scraper-food-drug-device)** | `api.fda.gov` | Class I/II/III food, drug & medical device recall monitoring |
| **[USASpending Federal Contracts & GovCon Awards](https://apify.com/tariffgrid/usaspending-federal-contracts-govcon-awards-scraper)** | `api.usaspending.gov` | Federal contracts, grants, contractor names & award amounts |
| **[US CPSC Consumer Product Safety Recalls](https://apify.com/tariffgrid/us-cpsc-consumer-product-safety-recalls-scraper)** | `saferproducts.gov` | Product recalls, UPCs, origin country, hazards & remedies |
| **[SEC EDGAR Company Filings (10-K, 10-Q, 8-K, Form 4)](https://apify.com/tariffgrid/sec-edgar-company-filings-scraper-10-k-10-q-8-k-form-4)** | `data.sec.gov` | Public company filings, insider trades & direct SEC links |

## Quick Run Example (USITC HTS via Apify API)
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

## AI Agent & MCP Ready
All 5 Actors run natively via the hosted **Apify MCP Server** and connect directly with Claude, ChatGPT, Cursor, Zapier, Make, and n8n.

---
Maintained by **[TariffGrid](https://apify.com/tariffgrid)** · MIT Licensed Client Examples
