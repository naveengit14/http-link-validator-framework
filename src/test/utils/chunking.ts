export function sliceForChunk<T>(items: T[], chunkIndex: number, chunkTotal: number): T[] {
  const total = Math.max(1, chunkTotal);
  const idx = Math.min(Math.max(1, chunkIndex), total) - 1;
  return items.filter((_, i) => (i % total) === idx);
}
