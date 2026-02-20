import type { RunArtifacts } from '../utils/types';

declare global {
  // eslint-disable-next-line no-var
  var __RUN_ARTIFACTS__: RunArtifacts | undefined;
}

export function setRunArtifacts(a: RunArtifacts) {
  globalThis.__RUN_ARTIFACTS__ = a;
}

export function getRunArtifacts(): RunArtifacts | undefined {
  return globalThis.__RUN_ARTIFACTS__;
}
