// Strip Nitro's default "X-Powered-By: Nuxt" response header.
// Uses h3 helper so it works on both Node.js and Cloudflare Workers.
export default defineEventHandler((event) => {
  // h3's setResponseHeader with empty string causes the header to be omitted
  // from the final response in most runtimes. removeResponseHeader exists in
  // newer h3 versions; fall back to setHeader for compat.
  if (typeof removeResponseHeader === 'function') {
    removeResponseHeader(event, 'x-powered-by')
  } else {
    setResponseHeader(event, 'x-powered-by', '')
  }
})
