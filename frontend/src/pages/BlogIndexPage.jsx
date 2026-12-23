import { Link } from 'react-router-dom'
import SeoHead from '../components/SeoHead'
import Footer from '../components/Footer'
import NotFound from './NotFound'
import { BUSINESS } from '../data/business'
import { BLOG_SEO, POSTS, formatPostDate, postPath, sortedPosts } from '../data/posts'

/** /blog: every post, newest first. With no posts there is no blog (NotFound). */
const BlogIndexPage = () => {
  if (!POSTS.length) return <NotFound />
  const posts = sortedPosts()

  return (
    <div>
      <SeoHead
        title={BLOG_SEO.title}
        description={BLOG_SEO.description}
        canonical={`${BUSINESS.url}${BLOG_SEO.path}`}
      />
      <section className="blog-hero">
        <div className="container blog-hero__inner">
          <h1>{BLOG_SEO.h1}</h1>
          <p>{BLOG_SEO.description}</p>
        </div>
      </section>
      <section className="blog-list">
        <div className="container blog-list__inner">
          {posts.map((post) => (
            <article key={post.slug} className="blog-card">
              <p className="blog-card__date">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </p>
              <h2>
                <Link to={postPath(post)}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <Link to={postPath(post)} className="blog-card__more" aria-label={`Read: ${post.title}`}>
                Read the article
              </Link>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default BlogIndexPage
