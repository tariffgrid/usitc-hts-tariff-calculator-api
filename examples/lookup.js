// Run TariffGrid USITC HTS & Federal Register Actor via Apify API
// Set APIFY_TOKEN from https://console.apify.com/settings/integrations

const APIFY_TOKEN = process.env.APIFY_TOKEN;
if (!APIFY_TOKEN) {
  throw new Error('Set APIFY_TOKEN environment variable first.');
}

const url =
  `https://api.apify.com/v2/acts/tariffgrid~usitc-hs-code-lookup-tariff-duty-calculator-trade-feed` +
  `/run-sync-get-dataset-items?token=${encodeURIComponent(APIFY_TOKEN)}`;

const res = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    mode: 'both',
    keywords: ['6109', '8507'],
    unitValueUsd: 12.5,
    quantity: 500,
    maxResultsPerKeyword: 15,
    federalRegisterTerm: 'tariff',
  }),
});

if (!res.ok) throw new Error(`Apify API error: HTTP ${res.status}`);
const records = await res.json();
console.log(`Returned ${records.length} live records:`);
console.table(
  records.slice(0, 10).map((r) => ({
    type: r.recordType,
    htsCode: r.htsCode || '-',
    duty: r.generalDutyRate || '-',
    title: r.description || r.title || '',
  }))
);
