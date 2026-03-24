#!/usr/bin/env node
import "dotenv/config";
import * as readline from "readline";
import { researchCompany } from "./researcher.js";
import { outputReport, generateDefaultOutputPath } from "./formatter.js";
import { ResearchConfig } from "./types.js";

function printUsage(): void {
  process.stderr.write(`
Usage: npm start -- [options] <company name>

Options:
  -o, --output <path>   Save report to a specific file path
  -s, --save            Auto-save to reports/<company>-<date>.md
  -v, --verbose         Show progress and token usage
  -h, --help            Show this help message

Examples:
  npm start -- "Tata Motors"
  npm start -- --verbose "Ola Electric"
  npm start -- --save "Mahindra Electric"
  npm start -- -o reports/my-report.md "Ather Energy"
  npm start -- "Exicom Tele-Systems" > exicom.md

`);
}

async function promptForCompany(): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stderr,
  });
  return new Promise((resolve) => {
    rl.question("Enter company name: ", (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let companyName: string | undefined;
  let outputPath: string | undefined;
  let saveToFile = false;
  let verbose = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--help" || arg === "-h") {
      printUsage();
      process.exit(0);
    } else if ((arg === "--output" || arg === "-o") && args[i + 1]) {
      outputPath = args[++i];
      saveToFile = true;
    } else if (arg === "--save" || arg === "-s") {
      saveToFile = true;
    } else if (arg === "--verbose" || arg === "-v") {
      verbose = true;
    } else if (!arg.startsWith("-") && companyName === undefined) {
      // Collect remaining positional args as the company name (supports multi-word)
      companyName = args
        .slice(i)
        .filter((a) => !a.startsWith("-"))
        .join(" ");
      break;
    }
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    process.stderr.write(
      "Error: ANTHROPIC_API_KEY is not set.\n" +
        "Set it in your environment or create a .env file (see .env.example).\n"
    );
    process.exit(1);
  }

  if (!companyName) {
    companyName = await promptForCompany();
  }

  if (!companyName) {
    process.stderr.write("Error: No company name provided.\n");
    printUsage();
    process.exit(1);
  }

  if (saveToFile && !outputPath) {
    outputPath = generateDefaultOutputPath(companyName);
  }

  const config: ResearchConfig = {
    companyName,
    outputPath,
    verbose,
  };

  try {
    const report = await researchCompany(config);
    outputReport(report, outputPath);
  } catch (err) {
    process.stderr.write(`Research failed: ${(err as Error).message}\n`);
    process.exit(1);
  }
}

main().catch((err: Error) => {
  process.stderr.write(`Unexpected error: ${err.message}\n`);
  process.exit(1);
});
