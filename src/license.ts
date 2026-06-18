/**
 * ReoGrid Pro license key.
 *
 * Read from `VITE_REOGRID_LICENSE_KEY` in your git-ignored `.env.local`.
 * If it is empty the grid still works for evaluation (with a watermark) —
 * paste a key into `.env.local` to remove it. See `.env.example`.
 *
 * Pass it to every grid via `options={{ licenseKey }}`.
 */
export const licenseKey = import.meta.env.VITE_REOGRID_LICENSE_KEY ?? '';

export const hasLicenseKey = licenseKey.trim().length > 0;
