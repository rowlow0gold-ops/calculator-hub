// Strip Nitro's default "X-Powered-By: Nuxt" response header.
// Runs on every request before the route handler responds.
export default defineEventHandler((event) => {
  event.node.res.removeHeader?.('X-Powered-By')
})
