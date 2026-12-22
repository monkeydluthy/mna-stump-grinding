import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { buildFaqPageSchema } from './src/data/faqs.js'
import { buildLocalBusinessSchema } from './src/data/localBusinessSchema.js'
import {
  localDetailIcon,
  LOCAL_DETAIL_SVG_ATTRS,
} from './src/data/localDetailIcons.js'
import { PORTFOLIO_SEO } from './src/data/seo.js'
import {
  LOCATIONS,
  buildLocationFaqSchema,
} from './src/data/locations.js'
import {
  BLOG_SEO,
  POSTS,
  buildArticleSchema,
  checkPosts,
  formatPostDate,
  postPath,
  postTitle,
  sortedPosts,
} from './src/data/posts.js'

const SITE_URL = 'https://mnastumpgrinding.com'

const escAttr = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const escHtml = (v) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Point the shell's og: tags at this page (index.html carries the homepage set) */
function withShareTags(html, { title, description, path: pagePath }) {
  const setProp = (h, key, value) =>
    h.replace(
      new RegExp(`(<meta\\s+property="${key}"\\s+content=")[^"]*(")`),
      `$1${escAttr(value)}$2`
    )
  let next = setProp(html, 'og:title', title)
  next = setProp(next, 'og:description', description)
  return setProp(next, 'og:url', `${SITE_URL}${pagePath}`)
}

/**
 * Injects LocalBusiness + FAQPage JSON-LD into static HTML so crawlers see
 * schema in view-source (areaServed stays in sync with SERVICE_AREA_BY_COUNTY).
 */
function structuredDataJsonLdPlugin() {
  return {
    name: 'structured-data-jsonld',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const localBusinessJson = JSON.stringify(
          buildLocalBusinessSchema(),
          null,
          2
        )
        const localBusinessScript = `    <script id="local-business-jsonld" type="application/ld+json">\n${localBusinessJson}\n    </script>`

        // Replace the hand-maintained LocalBusiness block in index.html
        let next = html.replace(
          /<script type="application\/ld\+json">\s*\{[\s\S]*?"@type"\s*:\s*"LocalBusiness"[\s\S]*?\}\s*<\/script>/,
          localBusinessScript
        )

        const faqJson = JSON.stringify(buildFaqPageSchema(), null, 2)
        const faqScript = `    <script type="application/ld+json">\n${faqJson}\n    </script>`
        next = next.replace(
          /(<\/script>\s*\n)(\s*<link rel="icon")/,
          `$1${faqScript}\n$2`
        )

        return next
      },
    },
  }
}

/**
 * Emits per-location HTML shells so Googlebot curl/view-source sees unique
 * title, canonical, H1, and FAQ JSON-LD (SPA still hydrates via the same JS).
 */
function locationPagesPlugin() {
  return {
    name: 'location-pages-html',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const baseHtml = fs.readFileSync(indexPath, 'utf8')

      for (const loc of LOCATIONS) {
        const faqJson = JSON.stringify(buildLocationFaqSchema(loc.faqs), null, 2)
        const faqScript = `<script id="location-faq-jsonld" type="application/ld+json">\n${faqJson}\n    </script>`
        const sectionsHtml = loc.sections?.length
          ? `\n      <section class="local-detail"><div class="local-detail__inner"><div class="local-detail__grid">` +
            loc.sections
              .map(
                (sec, i) =>
                  `<div class="local-detail__card"><svg ${LOCAL_DETAIL_SVG_ATTRS}>${localDetailIcon(i)}</svg><h2>${escHtml(sec.heading)}</h2><p>${escHtml(sec.body)}</p></div>`
              )
              .join('') +
            `</div></div></section>`
          : ''
        const crawlBlock = `
    <div id="location-crawl-content">
      <h1>${loc.h1}</h1>
      <p>${loc.intro}</p>${sectionsHtml}
      <p><a href="/">M&amp;A Stump Grinding home</a> · <a href="/portfolio">Portfolio</a></p>
    </div>`

        let html = baseHtml
          .replace(
            /<title>[^<]*<\/title>/,
            `<title>${loc.title}</title>`
          )
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${loc.description.replace(/"/g, '&quot;')}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/>/,
            `<link rel="canonical" href="https://mnastumpgrinding.com${loc.path}" />`
          )
          // Remove homepage critical hero entirely (don't leave a competing H1 for crawlers)
          .replace(
            /<!-- Stable LCP hero:[\s\S]*?<section id="critical-hero"[\s\S]*?<\/section>/,
            '<!-- critical-hero omitted on location page -->'
          )
          // Drop the homepage FAQPage so the shell only carries this page's FAQs
          .replace(
            /<script type="application\/ld\+json">\s*\{(?:(?!<\/script>)[\s\S])*?"@type"\s*:\s*"FAQPage"[\s\S]*?<\/script>\s*/,
            ''
          )
          .replace(
            /<div id="root"><\/div>/,
            `<div id="root">${crawlBlock}\n    </div>`
          )
          .replace(
            /(<\/script>\s*\n)(\s*<link rel="icon")/,
            `$1    ${faqScript}\n$2`
          )

        html = withShareTags(html, loc)
        // <slug>.html (not <slug>/index.html) so Netlify serves /<slug> without a 301 to /<slug>/
        fs.writeFileSync(path.join(distDir, `${loc.slug}.html`), html, 'utf8')
      }
    },
  }
}

/**
 * /portfolio would otherwise be served the homepage shell, whose static
 * #critical-hero H1 (hidden client-side only) makes two H1s for crawlers.
 * Emit a portfolio shell without the hero; React renders the page's own H1.
 */
function portfolioPagePlugin() {
  return {
    name: 'portfolio-page-html',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      let html = fs
        .readFileSync(indexPath, 'utf8')
        .replace(/<title>[^<]*<\/title>/, `<title>${PORTFOLIO_SEO.title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${escAttr(PORTFOLIO_SEO.description)}" />`
        )
        .replace(
          /<link rel="canonical" href="[^"]*"\s*\/>/,
          `<link rel="canonical" href="${SITE_URL}${PORTFOLIO_SEO.path}" />`
        )
        .replace(
          /<!-- Stable LCP hero:[\s\S]*?<section id="critical-hero"[\s\S]*?<\/section>/,
          '<!-- critical-hero omitted on portfolio page -->'
        )
        // Homepage FAQPage isn't visible on /portfolio
        .replace(
          /<script type="application\/ld\+json">\s*\{(?:(?!<\/script>)[\s\S])*?"@type"\s*:\s*"FAQPage"[\s\S]*?<\/script>\s*/,
          ''
        )

      html = withShareTags(html, PORTFOLIO_SEO)
      fs.writeFileSync(path.join(distDir, 'portfolio.html'), html, 'utf8')
    },
  }
}

/**
 * Emits blog.html (the list) and blog/<slug>.html (one per post) from src/data/posts.js,
 * so view-source carries each page's own title, canonical, H1, the whole text and, on a
 * post, BlogPosting JSON-LD (the SPA hydrates over it, as on a location page).
 * No posts: nothing is emitted and the site has no blog. A malformed post, or a post or
 * the list missing from public/sitemap.xml, fails the build.
 */
function blogPagesPlugin() {
  return {
    name: 'blog-pages-html',
    buildStart() {
      checkPosts()
      if (!POSTS.length) return
      const sitemap = fs.readFileSync(path.resolve(__dirname, 'public/sitemap.xml'), 'utf8')
      for (const pagePath of [BLOG_SEO.path, ...POSTS.map(postPath)]) {
        if (!sitemap.includes(`<loc>${SITE_URL}${pagePath}</loc>`)) {
          throw new Error(`public/sitemap.xml has no <loc> for ${SITE_URL}${pagePath}`)
        }
      }
    },
    closeBundle() {
      if (!POSTS.length) return
      const distDir = path.resolve(__dirname, 'dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return
      const baseHtml = fs.readFileSync(indexPath, 'utf8')

      const shell = ({ title, description, pagePath, body, jsonLd }) => {
        let html = baseHtml
          .replace(/<title>[^<]*<\/title>/, `<title>${escHtml(title)}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escAttr(description)}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/>/,
            `<link rel="canonical" href="${SITE_URL}${pagePath}" />`
          )
          .replace(
            /<!-- Stable LCP hero:[\s\S]*?<section id="critical-hero"[\s\S]*?<\/section>/,
            '<!-- critical-hero omitted on blog page -->'
          )
          // The homepage FAQPage is not on a blog page
          .replace(
            /<script type="application\/ld\+json">\s*\{(?:(?!<\/script>)[\s\S])*?"@type"\s*:\s*"FAQPage"[\s\S]*?<\/script>\s*/,
            ''
          )
          .replace(/<div id="root"><\/div>/, `<div id="root">${body}\n    </div>`)
        if (jsonLd) {
          const script = `<script id="blog-article-jsonld" type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>`
          html = html.replace(/(<\/script>\s*\n)(\s*<link rel="icon")/, `$1    ${script}\n$2`)
        }
        return withShareTags(html, { title, description, path: pagePath })
      }

      const posts = sortedPosts()
      const listBody = `
    <div id="blog-crawl-content">
      <section class="blog-hero"><div class="container blog-hero__inner"><h1>${escHtml(BLOG_SEO.h1)}</h1><p>${escHtml(BLOG_SEO.description)}</p></div></section>
      <section class="blog-list"><div class="container blog-list__inner">${posts
        .map(
          (post) =>
            `<article class="blog-card"><p class="blog-card__date"><time datetime="${post.date}">${formatPostDate(post.date)}</time></p><h2><a href="${postPath(post)}">${escHtml(post.title)}</a></h2><p>${escHtml(post.description)}</p></article>`
        )
        .join('')}</div></section>
      <p><a href="/">M&amp;A Stump Grinding home</a> · <a href="/portfolio">Portfolio</a></p>
    </div>`
      fs.writeFileSync(
        path.join(distDir, 'blog.html'),
        shell({ title: BLOG_SEO.title, description: BLOG_SEO.description, pagePath: BLOG_SEO.path, body: listBody }),
        'utf8'
      )

      fs.mkdirSync(path.join(distDir, 'blog'), { recursive: true })
      for (const post of posts) {
        const body = `
    <div id="blog-crawl-content">
      <section class="blog-hero"><div class="container blog-hero__inner"><p class="blog-hero__crumb"><a href="${BLOG_SEO.path}">Blog</a> · <time datetime="${post.date}">${formatPostDate(post.date)}</time></p><h1>${escHtml(post.title)}</h1><p>${escHtml(post.intro)}</p></div></section>
      <article class="blog-post"><div class="container blog-post__inner">${post.sections
        .map(
          (section) =>
            `<section><h2>${escHtml(section.heading)}</h2>${section.body.map((p) => `<p>${escHtml(p)}</p>`).join('')}</section>`
        )
        .join('')}</div></article>
      <p><a href="${BLOG_SEO.path}">All articles</a> · <a href="/">M&amp;A Stump Grinding home</a></p>
    </div>`
        // blog/<slug>.html (not blog/<slug>/index.html) so Netlify serves /blog/<slug> with no 301
        fs.writeFileSync(
          path.join(distDir, 'blog', `${post.slug}.html`),
          shell({
            title: postTitle(post),
            description: post.description,
            pagePath: postPath(post),
            body,
            jsonLd: buildArticleSchema(post),
          }),
          'utf8'
        )
      }
    },
  }
}

/**
 * Applies src/data/titles.json (the DDS SEO pod's title/description overrides, one
 * entry per page path) to the emitted shells, last: "/" -> index.html, "/portfolio" ->
 * portfolio.html, "/stump-grinding-<city>-fl" -> <slug>.html. Only the title, the meta
 * description and the og share tags change; canonical and JSON-LD stay as emitted. A path
 * with no shell is reported and skipped, never created. SeoHead applies the same file at
 * runtime so the rendered page agrees with the served HTML. {} = no-op.
 */
function titleOverridesPlugin() {
  return {
    name: 'title-overrides-html',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const file = path.resolve(__dirname, 'src/data/titles.json')
      if (!fs.existsSync(file)) return
      const overrides = JSON.parse(fs.readFileSync(file, 'utf8'))
      if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) {
        throw new Error('src/data/titles.json must be an object keyed by page path')
      }
      for (const [pagePath, meta] of Object.entries(overrides)) {
        if (!meta || typeof meta.title !== 'string' || typeof meta.description !== 'string') {
          throw new Error(`titles.json: ${pagePath} needs string title and description`)
        }
        if (meta.title.length > 70 || meta.description.length > 180) {
          throw new Error(`titles.json: ${pagePath} title/description too long`)
        }
        const slug = pagePath.replace(/^\/+|\/+$/g, '')
        const target = path.join(distDir, slug ? `${slug}.html` : 'index.html')
        if (!fs.existsSync(target)) {
          console.warn(`title override skipped (no shell for ${pagePath})`)
          continue
        }
        let html = fs
          .readFileSync(target, 'utf8')
          .replace(/<title>[^<]*<\/title>/, `<title>${escHtml(meta.title)}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escAttr(meta.description)}" />`
          )
        html = withShareTags(html, { title: meta.title, description: meta.description, path: slug ? `/${slug}` : '/' })
        fs.writeFileSync(target, html, 'utf8')
        console.log(`title override applied: ${pagePath}`)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), structuredDataJsonLdPlugin(), locationPagesPlugin(), portfolioPagePlugin(), blogPagesPlugin(), titleOverridesPlugin()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        credentials: true
      }
    }
  }
})
