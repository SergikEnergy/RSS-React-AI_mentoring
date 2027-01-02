/*
 * How long cached data counts as fresh, in milliseconds (30 seconds).
 *
 * Fresh data is shown from the cache and is not requested again when a component mounts or the
 * window gets focus. Stale data is still shown at once, but it is refreshed in the background.
 * RTK Query counts in seconds, so it uses STALE_TIME_MS / 1000.
 */
export const STALE_TIME_MS = 30_000
