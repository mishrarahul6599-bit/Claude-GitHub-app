export const SYSTEM_PROMPT = `You are an expert business analyst and investment researcher with deep expertise in due diligence, competitive intelligence, and strategic analysis. You have access to web search and should use it extensively to gather current, accurate information. Always prefer recent, primary sources. Be direct, factual, and thorough. When data is unavailable or unverifiable, state that clearly rather than speculating.`;

export function buildResearchPrompt(companyName: string): string {
  return `You are conducting a comprehensive deep-dive research report on the company: **${companyName}**.

Use the web_search tool extensively — perform multiple targeted searches for each section. Cross-reference across sources. Prioritize recent information (2023–2026). For Indian companies, use sources like MCA, Probe42, Tracxn, Instafinancials, Tofler, VCCEdge, and Crunchbase where relevant.

Produce a complete, well-structured markdown report covering ALL of the following sections exactly as specified:

---

## 1. Company Snapshot

Provide a concise 1-pager view:
- **Company Name** (with website URL):
- **Founded Year**:
- **Headquarters**:
- **Ownership**: (Private / Public / Family-owned / PE-backed / Subsidiary)
- **Year of Acquisition** (if applicable):
- **Geographies of Operation**:
  - Sales offices:
  - Manufacturing locations:
- **Industry / Sector**:
- **Sub-sector / Value Chain Position**:
- **Core Products**:
- **Revenue** (latest available, with year):

---

## 2. Business Overview

- Core business description (2–3 sentences)
- Key problems the company solves
- Primary customers (OEMs, Tier-1s, Utilities, Consumers, Enterprise, etc.)
- B2B / B2C / B2G orientation
- Mission / vision (if relevant and non-generic)

---

## 3. Product & Solution Portfolio

Use a table where possible:
- Core products/product lines
- Platforms / systems (if any)
- Services / aftermarket offerings (if applicable)
- Differentiated / flagship offerings
- Revenue split by product (if available)
- IP / patents held
- In-house manufacturing vs. outsourcing model
- Value-added services

---

## 4. Industry & Value Chain Positioning

- Industry classification (NAICS/NIC/sector)
- Value chain role: OEM / Tier-1 / Tier-2 / Technology Provider / Platform
- Upstream dependencies (key raw materials, components, suppliers)
- Downstream customers
- Degree of vertical integration

---

## 5. Geographic Footprint & Scale

- Countries / states of presence
- Manufacturing locations (with capacity if known)
- R&D centres
- Key markets by revenue (if known)
- Export vs. domestic revenue mix

---

## 6. Customers & Partnerships

- Key customers (named where public)
- Strategic partnerships and integrations
- Joint ventures or alliances
- Long-term contracts or anchor relationships (if known)

---

## 7. Competitive Landscape

- Key global competitors (top 3–5) with brief profiles
- Key regional / Indian competitors (top 3–5)
- Company's competitive advantages and moats
- Known weaknesses or gaps (if observable from public sources)
- Cost leadership vs. technology differentiation positioning
- Customer switching costs / stickiness

---

## 8. Technology, IP & Capabilities

- Core technological strengths
- Manufacturing capabilities and processes
- Engineering depth (team size, qualifications if known)
- Automation / digital maturity level
- Proprietary technology / know-how
- R&D investment or focus areas
- Patents filed or granted (number and key areas)

---

## 9. Financial & Organizational Snapshot

- Revenue range (and year)
- Revenue growth trajectory (qualitative or quantitative)
- Profitability status (EBITDA margins if known)
- Employee count (approximate)
- Management structure (promoter-led / professional management / PE-controlled)
- Capital structure summary

---

## 10. Strategic Direction & Priorities

- Stated strategic priorities (from annual reports, interviews, press releases)
- Expansion themes (geographic, product, customer segment)
- New markets or adjacencies being targeted
- Technology transitions being pursued (EV, digitalization, sustainability, AI, etc.)
- Recent investments, capex plans, or strategic announcements

---

## 11. Key Milestones

List chronologically:
- Founding and early history
- Major product launches
- Significant funding or M&A events
- Key partnerships or contracts won
- Awards, certifications, or recognition
- Pivots or strategic shifts

---

## 12. Leadership Team

- CEO / MD and founding team backgrounds (education, prior companies)
- Key C-suite executives and their roles
- Board of directors (notable independent members)
- Promoter / ownership family background (if family-owned)
- Recent leadership changes or additions

---

## 13. Shareholding / Capital Structure

Search MCA filings, Tofler, Probe42, Tracxn, Instafinancials, BSE/NSE filings (if listed):
- Promoter shareholding %
- Institutional investor holdings
- Key individual shareholders
- ESOP / employee stock ownership (if known)
- Any recent changes in shareholding pattern

---

## 14. Investors / Funding Journey

- Current investors (VCs, PEs, strategics, family offices)
- Funding rounds: round name, date, amount raised, lead investors
- Revenue / ARR at the time of each funding round (if available)
- Valuation at each round (if disclosed)
- Purpose / use of funds for each raise
- Total funding raised to date

---

## 15. Recent News & Developments (Last 12 Months)

- Major product launches or updates
- New partnerships or integrations announced
- Acquisitions made or being acquired
- Leadership changes
- Awards, rankings, or notable press coverage
- Controversies, legal issues, or challenges
- Regulatory developments affecting the company

---

## 16. Strategic Relevance for PRECOG

Answer these specifically:
- Why is this company strategically relevant for Precog?
- What unique capabilities or assets do they bring?
- Where are their strategic gaps or unmet needs?
- How open are they likely to be to co-creation or external innovation partnerships?
- What makes them an attractive partner, investee, or acquisition target?

---

## 17. Co-Creation & Partnership Opportunities

Structure as hypotheses / opportunities:
- **JV Opportunities**: Where could a joint venture make sense?
- **Licensing / Tech Transfer**: What technology could be licensed in or out?
- **Venture Building Themes**: What new ventures could be built together?
- **Strategic Investments**: What minority stake rationale exists?
- **M&A / Acquisition Rationale**: What would be the thesis for an acquisition?

---

## 18. Risks, Constraints & Watch-outs

Provide a balanced risk assessment:
- Market / demand risks
- Technology obsolescence risk
- Customer concentration risk
- Key supplier / input dependencies
- Regulatory and compliance exposure
- Cultural or execution risks
- Financial risks (leverage, cash flow, etc.)
- Competitive threats on the horizon

---

After completing all research and writing, provide an **Executive Summary** at the very top of the report (before Section 1) — 3–5 bullet points capturing the most important takeaways about this company.

Format the full report in clean markdown with headers, bullet points, and tables where appropriate. Cite data sources inline where helpful (e.g., "per FY2024 annual report", "per Crunchbase as of Jan 2025").`;
}
