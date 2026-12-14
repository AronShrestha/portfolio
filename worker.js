export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'www.aronshrestha.com.np') {
      url.protocol = 'https:'
      url.hostname = 'aronshrestha.com.np'
      url.port = ''
      return Response.redirect(url.href, 301)
    }

    return env.ASSETS.fetch(request)
  },
}
