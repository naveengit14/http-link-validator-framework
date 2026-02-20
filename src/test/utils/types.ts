export type PageAnalytics = {
  route: string;
  url: string;
  title?: string;
  h1?: string;
  canonical?: string;
  linkCount: number;
  uniqueLinkCount: number;
  navMs?: number;
  soft404?: boolean;
  soft404Reason?: string;
  timestamp: string;
};

export type RunArtifacts = {
  generatedAt: string;
  baseUrl: string;
  chunkIndex: number;
  chunkTotal: number;
  pages: PageAnalytics[];
  workingLinks: any[];
  brokenLinks: any[];
  soft404Links: any[];
  envMismatchLinks: any[];
};
