#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const ACTOR_ID = 'tariffgrid~usitc-hs-code-lookup-tariff-duty-calculator-trade-feed';

const server = new McpServer({
  name: 'tariffgrid-usitc-hts',
  version: '1.0.0',
});

server.tool(
  'lookup_us_hts_tariff',
  'Look up live 10-digit U.S. Harmonized Tariff Schedule (HTS) codes, general/FTA duty rates, estimated customs duty + MPF fees, and Federal Register tariff notices from CBP, USTR, USITC, and ITA.',
  {
    mode: z
      .enum(['both', 'hts_search', 'tariff_feed'])
      .default('both')
      .describe('Choose USITC HTS lookup, Federal Register notices, or both.'),
    keywords: z
      .array(z.string())
      .default(['6109', '8507'])
      .describe('4-digit USITC HTS headings (e.g. "6109" cotton t-shirts, "8507" batteries, "8471" laptops).'),
    unitValueUsd: z
      .number()
      .nonnegative()
      .default(10)
      .describe('FOB unit customs value in USD.'),
    quantity: z
      .number()
      .int()
      .positive()
      .default(100)
      .describe('Total shipment quantity for duty and MPF calculation.'),
    maxResultsPerKeyword: z
      .number()
      .int()
      .min(1)
      .max(40)
      .default(15)
      .describe('Maximum HTS records to return per heading.'),
    federalRegisterTerm: z
      .string()
      .default('tariff')
      .describe('Filter term for CBP/USTR/USITC/ITA Federal Register notices.'),
  },
  async (args) => {
    const token = process.env.APIFY_TOKEN;
    if (!token) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: 'Missing APIFY_TOKEN environment variable. Create a free token at https://console.apify.com/settings/integrations to call tariffgrid/usitc-hs-code-lookup-tariff-duty-calculator-trade-feed.',
          },
        ],
      };
    }

    const url = `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(45000),
    });

    if (!response.ok) {
      const errText = await response.text();
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Apify Actor request failed (HTTP ${response.status}): ${errText.slice(0, 300)}`,
          },
        ],
      };
    }

    const data = await response.json();
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
