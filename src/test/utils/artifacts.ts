import * as fs from 'node:fs';
import * as path from 'node:path';
import { humanTimestamp } from './time';
import type { RunArtifacts } from './types';

export const ARTIFACTS_DIR = path.join(process.cwd(), 'artifacts');

export function ensureArtifactsDir(): void {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

export function writeJson(name: string, data: unknown): string {
  ensureArtifactsDir();
  const p = path.join(ARTIFACTS_DIR, name);
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf-8');
  return p;
}

export function makeRunArtifactsSeed(baseUrl: string, chunkIndex: number, chunkTotal: number): RunArtifacts {
  return {
    generatedAt: humanTimestamp(new Date()),
    baseUrl,
    chunkIndex,
    chunkTotal,
    pages: [],
    workingLinks: [],
    brokenLinks: [],
    soft404Links: [],
    envMismatchLinks: []
  };
}
