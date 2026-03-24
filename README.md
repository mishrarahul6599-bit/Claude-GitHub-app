# Company Deep Dive

AI-powered company research tool that generates comprehensive due-diligence reports using Claude with real-time web search.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

## Usage

```bash
# Basic usage — outputs report to stdout
npm start -- "Tata Motors"

# With verbose progress output (search count, token usage)
npm start -- --verbose "Ola Electric"

# Auto-save to reports/<company>-<date>.md
npm start -- --save "Mahindra Electric"

# Save to a specific file
npm start -- -o reports/ather.md "Ather Energy"

# Pipe to file
npm start -- "Exicom Tele-Systems" > exicom.md

# Interactive prompt (no args)
npm start
```

## Report Structure

Each report covers 18 sections:

1. **Executive Summary** — Top 3–5 takeaways
2. **Company Snapshot** — 1-pager: founding, HQ, ownership, geographies, revenue
3. **Business Overview** — What they do, problems solved, customer orientation
4. **Product & Solution Portfolio** — Products, platforms, services, IP/patents
5. **Industry & Value Chain Positioning** — Role in value chain, upstream/downstream
6. **Geographic Footprint & Scale** — Presence, manufacturing, R&D, export mix
7. **Customers & Partnerships** — Key clients, JVs, strategic alliances
8. **Competitive Landscape** — Global & regional competitors, moats, weaknesses
9. **Technology, IP & Capabilities** — Core tech, manufacturing depth, R&D
10. **Financial & Organizational Snapshot** — Revenue, margins, headcount, structure
11. **Strategic Direction & Priorities** — Expansion themes, tech transitions, capex
12. **Key Milestones** — Chronological history: founding, launches, funding, awards
13. **Leadership Team** — CEO, C-suite, board, promoter background
14. **Shareholding / Capital Structure** — Promoter %, institutional holdings
15. **Investors / Funding Journey** — Rounds, amounts, investors, valuation
16. **Recent News & Developments** — Last 12 months of significant events
17. **Strategic Relevance for PRECOG** — Partnership/investment rationale
18. **Co-Creation & Partnership Opportunities** — JV, licensing, M&A hypotheses
19. **Risks, Constraints & Watch-outs** — Market, tech, regulatory, competitive risks

## Requirements

- Node.js 18+
- Anthropic API key with access to `claude-sonnet-4-6` and the `web_search` tool
