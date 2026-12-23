import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import SeoHead from '../components/SeoHead'
import Footer from '../components/Footer'
import NotFound from './NotFound'
import { BUSINESS } from '../data/business'
import {
  BLOG_SEO,
  buildArticleSchema,
  formatPostDate,
  getPostBySlug,
  postPath,
  postTitle,
} from '../data/posts'

const ARTICLE_SCRIPT_ID = 'blog-article-jsonld'

/** /blog/<slug>: one post. An unknown slug is NotFound. */
const BlogPostPage = () => {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  useEffect(() => {
    if (!post) return undefined
    document.getElementById(ARTICLE_SCRIPT_ID)?.remove()
    const script = document.createElement('script')
    script.id = ARTICLE_SCRIPT_ID
    script.type = 'application/ld+json'
    script.text = JSON.stringify(buildArticleSchema(post))
    document.head.appendChild(script)
    return () => {
      document.getElementById(ARTICLE_SCRIPT_ID)?.remove()
    }
  }, [post])

  if (!post) return <NotFound />

  return (
    <div>
      <SeoHead
        title={postTitle(post)}
        description={post.description}
        canonical={`${BUSINESS.url}${postPath(post)}`}
      />
      <section className="blog-hero">
        <div className="container blog-hero__inner">
          <p className="blog-hero__crumb">
            <Link to={BLOG_SEO.path}>Blog</Link>
            <span aria-hidden="true"> · </span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </p>
          <h1>{post.title}</h1>
          <p>{post.intro}</p>
        </div>
      </section>
      <article className="blog-post">
        <div className="container blog-post__inner">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </section>
          ))}
          <div className="blog-post__cta">
            <p>Need a stump gone? {BUSINESS.name} serves {BUSINESS.serviceArea}.</p>
            <div className="blog-post__actions">
              <a href={`tel:${BUSINESS.phoneE164}`} data-link-location="blog-post" className="btn btn-primary">
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link to={BLOG_SEO.path} className="blog-post__back">
                All articles
              </Link>
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </div>
  )
}

export default BlogPostPage
