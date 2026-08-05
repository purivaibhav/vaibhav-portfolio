const SITE_URL = 'https://VaibhavDev.com'

export default function sitemap() {
  const now = new Date()
  const routes = ['', '#about', '#services', '#work', '#skills', '#testimonials', '#faq', '#contact']
  return routes.map((r) => ({
    url: `${SITE_URL}/${r}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: r === '' ? 1 : 0.7,
  }))
}
