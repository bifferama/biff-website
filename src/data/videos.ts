export interface VideoFeature {
  title: string;
  /** Allowed embed URL, or null. */
  embedUrl: string | null;
  /** Public watch URL, or null. */
  watchUrl: string | null;
}

/** Confirmed videos only. Empty renders a placeholder. */
export const videos: VideoFeature[] = [];
