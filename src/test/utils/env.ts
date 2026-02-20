import * as fs from 'node:fs';
import * as path from 'node:path';
import * as dotenv from 'dotenv';

dotenv.config();

function asInt(v: string | undefined, d: number): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

export const env = {
  BASE_URL: process.env.BASE_URL ?? 'https://stg.hdsupplysolutions.com',
  ENV_NAME: process.env.ENV_NAME ?? 'stg',
  ROUTES_FILE: process.env.ROUTES_FILE ?? 'src/test/data/routes.json',
  CHUNK_INDEX: asInt(process.env.CHUNK_INDEX, 1),
  CHUNK_TOTAL: asInt(process.env.CHUNK_TOTAL, 1),
  REQUEST_TIMEOUT_MS: asInt(process.env.REQUEST_TIMEOUT_MS, 15_000),
  MAX_CONCURRENCY: asInt(process.env.MAX_CONCURRENCY, 8),
  SOFT404_TITLE_REGEX: new RegExp(process.env.SOFT404_TITLE_REGEX ?? '(page not found|404)', 'i'),
  SOFT404_BODY_REGEX: new RegExp(process.env.SOFT404_BODY_REGEX ?? "(page not found|we can't find|does not exist)", 'i'),
  MISMATCH_ALLOWLIST_HOSTS: (process.env.MISMATCH_ALLOWLIST_HOSTS ?? '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
};

export function readRoutes(): string[] {
  const abs = path.isAbsolute(env.ROUTES_FILE) ? env.ROUTES_FILE : path.join(process.cwd(), env.ROUTES_FILE);
  const raw = fs.readFileSync(abs, 'utf-8');
  const routes = JSON.parse(raw) as string[];
  return routes.map(r => r.trim()).filter(Boolean);
}
