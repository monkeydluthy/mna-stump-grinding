/**
 * Blog posts: the single source for the /blog list, each /blog/<slug> page, the routes,
 * the Blog link in the header, and the static shells the build writes (vite.config.js,
 * blogPagesPlugin). A post arrives as a pull request that adds one entry here and one
 * address to public/sitemap.xml, the same way a city page does. There is no editor.
 *
 * While POSTS is empty the site has no blog at all: no route, no link, no shell.
 *
 * One entry:
 *   {
 *     slug: 'how-deep-does-stump-grinding-go',     // lower case, digits and hyphens
 *     title: 'How Deep Does Stump Grinding Go?',   // the page's H1 and its <title> stem
 *     description: '...',                          // meta description and the list's blurb, 180 characters at most
 *     date: '2027-01-12',                          // YYYY-MM-DD, the day it is published
 *     intro: '...',                                // one paragraph under the title
 *     sections: [{ heading: '...', body: ['paragraph', 'paragraph'] }],
 *   }
 * Text only: no HTML in any field (it is printed as written, and escaped in the shell).
 * Newest first is worked out from `date`; the order here does not matter.
 */

import { BUSINESS } from './business.js'

export const POSTS = [
  {
    "slug": "stump-grinding-vs-stump-removal",
    "title": "Stump Grinding vs. Stump Removal: What's the Difference?",
    "description": "Stump grinding and stump removal are two different jobs. Here is how each one works, what it leaves in your yard, and which one most homeowners choose.",
    "date": "2026-12-22",
    "intro": "\"Stump removal\" and \"stump grinding\" get used as if they mean the same thing. They are two different ways to get rid of a stump, and the one you pick changes what your yard looks like when the job is done.",
    "sections": [
      {
        "heading": "What stump grinding is",
        "body": [
          "A stump grinder shreds the stump below ground level, so there is nothing left to trip over. We typically grind 6 to 12 inches below ground level, which is enough for grass, sod, or most landscaping.",
          "Grinding also breaks down the major surface roots in the grinding area. Most stumps take about 30 minutes to an hour. Larger stumps take longer."
        ]
      },
      {
        "heading": "What full stump removal is",
        "body": [
          "Full stump removal digs out the entire root ball. It takes everything, but it is far more disruptive to your yard than grinding.",
          "That is why grinding is the most common fix, and why most homeowners choose it."
        ]
      },
      {
        "heading": "What is left when the grinding is done",
        "body": [
          "Wood chips. They can be used as mulch or backfill. When the stump is ground, we spread the chips out neatly and fill the hole with what is left. If you would rather not keep them, we can pick the chips up completely.",
          "We rake the site when we are done. Tell us which you prefer when you book."
        ]
      },
      {
        "heading": "When to ask for more than a standard grind",
        "body": [
          "If you are planting a tree in the same spot, or need a deeper grind for a specific project, tell us when you request a quote and we will plan for it.",
          "A stump next to a fence, driveway, sidewalk or foundation can be ground in most cases. Our grinder is compact enough to reach tight spots, and we walk the site with you first and explain what we can safely grind."
        ]
      },
      {
        "heading": "What decides the price",
        "body": [
          "It depends on the stump's diameter, how much root flare there is, how easily the machine can reach it, and how many stumps you have. We handle stumps of all sizes, from small ornamental trees to large oaks and palms.",
          "Estimates are free. Call or send a photo and we will quote you. M&A Stump Grinding is fully insured and serves Tampa, Thonotosassa, Brandon, Wesley Chapel, Lutz, Riverview and the surrounding communities."
        ]
      }
    ]
  },
]

export const BLOG_SEO = {
  path: '/blog',
  title: 'Blog | M&A Stump Grinding',
  h1: 'M&A Stump Grinding Blog',
  description:
    'Articles from M&A Stump Grinding on stump grinding and yard cleanup in Tampa and Hillsborough County.',
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DAY = /^\d{4}-\d{2}-\d{2}$/
const text = (v) => typeof v === 'string' && v.trim() !== '' && !/[<>]/.test(v)

/** Throws on a malformed entry, so a bad post fails the build instead of going live. */
export function checkPosts(posts = POSTS) {
  const seen = new Set()
  for (const p of posts) {
    const at = `posts.js: ${p?.slug || '(no slug)'}`
    if (!p || !SLUG.test(p.slug || '')) throw new Error(`${at}: slug must be lower case words joined by hyphens`)
    if (seen.has(p.slug)) throw new Error(`${at}: the slug is used twice`)
    seen.add(p.slug)
    if (!text(p.title) || p.title.length > 70) throw new Error(`${at}: title is needed, text only, 70 characters at most`)
    if (!text(p.description) || p.description.length > 180) throw new Error(`${at}: description is needed, text only, 180 characters at most`)
    if (!DAY.test(p.date || '') || Number.isNaN(Date.parse(`${p.date}T12:00:00Z`))) throw new Error(`${at}: date must be YYYY-MM-DD`)
    if (!text(p.intro)) throw new Error(`${at}: intro is needed, text only`)
    if (!Array.isArray(p.sections) || !p.sections.length) throw new Error(`${at}: at least one section is needed`)
    for (const s of p.sections) {
      if (!text(s?.heading)) throw new Error(`${at}: every section needs a heading, text only`)
      if (!Array.isArray(s.body) || !s.body.length || !s.body.every(text)) throw new Error(`${at}: every section needs paragraphs, text only`)
    }
  }
  return posts
}

/** Newest first. */
export const sortedPosts = (posts = POSTS) =>
  [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))

export const postPath = (post) => `${BLOG_SEO.path}/${post.slug}`

export const postTitle = (post) => `${post.title} | M&A Stump Grinding`

export const getPostBySlug = (slug, posts = POSTS) => posts.find((p) => p.slug === slug) || null

/** "January 12, 2027": built from the parts, so no time zone can move the day. */
export function formatPostDate(day) {
  const [y, m, d] = day.split('-').map(Number)
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `${months[m - 1]} ${d}, ${y}`
}

export function buildArticleSchema(post) {
  const url = `${BUSINESS.url}${postPath(post)}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    mainEntityOfPage: url,
    url,
    image: BUSINESS.ogImage,
    author: { '@type': 'Organization', name: BUSINESS.name, url: BUSINESS.url },
    publisher: { '@type': 'Organization', name: BUSINESS.name, url: BUSINESS.url },
  }
}
