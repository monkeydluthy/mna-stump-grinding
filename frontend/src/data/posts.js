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

export const POSTS = []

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
