import { labVideos } from "@/data/labVideos";

/**
 * Lab Videos stays out of navigation and landing-page UI until the catalog
 * has at least one video. Add entries to `src/data/labVideos.ts` to show it
 * again. The `/lab-videos` route and page component stay in place either way.
 */
export const showLabVideos = labVideos.length > 0;
