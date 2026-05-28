// Strip Nitro's default "X-Powered-By: Nuxt" header at response time.
// Uses the beforeResponse hook so we run *after* Nitro has set the header
// (server middleware runs too early and the header gets added back).
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('beforeResponse', (event) => {
    removeResponseHeader(event, 'x-powered-by')
  })
})
