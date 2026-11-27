/* Public configuration. Contains NO secrets.
   The request API base URL is public by design; all credentials stay server-side
   in Cloudflare Worker secrets. Set to the deployed Worker URL after deployment.
   TURNSTILE_SITE_KEY is also public by design; the secret stays in the Worker. */
window.PROJECT_REQUEST_ENDPOINT = window.PROJECT_REQUEST_ENDPOINT || 'https://htkno1-freelance-intake.htkno1-intake.workers.dev';
window.TURNSTILE_SITE_KEY = window.TURNSTILE_SITE_KEY || '0x4AAAAAAGVv8l90bh6TYYs1';
