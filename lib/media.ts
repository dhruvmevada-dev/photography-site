export interface MediaSource {
  /**
   * Relative object key inside your Cloudflare R2 bucket, e.g. "editorial/kyoto-rain.jpg".
   * Once NEXT_PUBLIC_R2_BASE_URL is configured, all images resolve to `${R2_BASE_URL}/${r2Key}`.
   */
  r2Key: string;
  /**
   * Fallback sample image URL used when NEXT_PUBLIC_R2_BASE_URL is not yet set.
   */
  fallbackUrl: string;
}

const R2_BASE_URL = process.env.NEXT_PUBLIC_R2_BASE_URL?.trim().replace(/\/+$/, "") || "";

/**
 * Resolves a media item to its Cloudflare R2 URL when configured,
 * or falls back to the sample image URL during local development.
 */
export function getMediaUrl(media: MediaSource): string {
  if (R2_BASE_URL) {
    const cleanKey = media.r2Key.replace(/^\/+/, "");
    return `${R2_BASE_URL}/${cleanKey}`;
  }
  return media.fallbackUrl;
}

export function isR2Configured(): boolean {
  return Boolean(R2_BASE_URL);
}
