export interface ResearchConfig {
  companyName: string;
  outputPath?: string;
  verbose?: boolean;
}

export interface ResearchReport {
  companyName: string;
  generatedAt: string;
  rawMarkdown: string;
}
