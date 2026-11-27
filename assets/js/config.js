/* Public configuration. Contains NO secrets.
   The request API base URL is public by design; all credentials stay server-side
   in Cloudflare Worker secrets. Set to the deployed Worker URL after deployment. */
window.PROJECT_REQUEST_ENDPOINT = window.PROJECT_REQUEST_ENDPOINT || '';
