import Anthropic from "@anthropic-ai/sdk";
import { ResearchConfig, ResearchReport } from "./types.js";
import { buildResearchPrompt, SYSTEM_PROMPT } from "./prompts.js";

export async function researchCompany(
  config: ResearchConfig
): Promise<ResearchReport> {
  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  if (config.verbose) {
    process.stderr.write(`\nResearching: ${config.companyName}\n`);
    process.stderr.write(
      "This may take 2–5 minutes while Claude performs web searches...\n\n"
    );
  }

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 20000,
    system: SYSTEM_PROMPT,
    tools: [
      {
        type: "web_search_20250305",
        name: "web_search",
        max_uses: 20,
      } as Anthropic.Tool,
    ],
    messages: [
      {
        role: "user",
        content: buildResearchPrompt(config.companyName),
      },
    ],
  });

  // Extract the final text block(s) — Claude interleaves tool_use/tool_result blocks
  // with text blocks; the last text block is the synthesized report
  const textBlocks = response.content.filter(
    (block): block is Anthropic.TextBlock => block.type === "text"
  );

  if (textBlocks.length === 0) {
    throw new Error(
      "No text content in response — the research did not produce a report"
    );
  }

  const rawMarkdown = textBlocks[textBlocks.length - 1].text;

  if (config.verbose) {
    const searchCount = response.content.filter(
      (b) => b.type === "tool_use"
    ).length;
    process.stderr.write(
      `Research complete. Performed ${searchCount} web searches.\n`
    );
    process.stderr.write(
      `Tokens used — input: ${response.usage.input_tokens}, output: ${response.usage.output_tokens}\n\n`
    );
  }

  return {
    companyName: config.companyName,
    generatedAt: new Date().toISOString(),
    rawMarkdown,
  };
}
