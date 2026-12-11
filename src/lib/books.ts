export const COVER_DIMS: Record<string, { w: number; h: number }> = {
  "/guide/display.jpeg": { w: 1024, h: 1536 },
  "/guide/cover.jpeg": { w: 1024, h: 1536 },
  "/books/night.png": { w: 1051, h: 1496 },
  "/books/healthy-living.png": { w: 1024, h: 1535 },
  "/books/ai-powered.png": { w: 1054, h: 1492 },
  "/books/prevention.png": { w: 1024, h: 1535 },
  "/books/dont-wait.png": { w: 718, h: 1024 },
};

export function dimsFor(coverImage?: string): { w: number; h: number } {
  return (coverImage && COVER_DIMS[coverImage]) || { w: 800, h: 1200 };
}
