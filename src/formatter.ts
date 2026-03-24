import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { ResearchReport } from "./types.js";

export function formatReport(report: ResearchReport): string {
  const generatedAt = new Date(report.generatedAt).toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "short",
  });

  const header = `# Company Deep Dive: ${report.companyName}

> **Generated:** ${generatedAt}
> **Powered by:** Claude (claude-sonnet-4-6) with web search

---

`;

  return header + report.rawMarkdown;
}

export function outputReport(
  report: ResearchReport,
  outputPath?: string
): void {
  const formatted = formatReport(report);

  if (outputPath) {
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, formatted, "utf-8");
    process.stderr.write(`Report saved to: ${outputPath}\n`);
  }

  process.stdout.write(formatted);
}

export function generateDefaultOutputPath(companyName: string): string {
  const slug = companyName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const date = new Date().toISOString().split("T")[0];
  return join("reports", `${slug}-${date}.md`);
}
