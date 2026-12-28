import { useEffect } from 'react'
import { posts } from '../data/posts.js'
import { formatDate } from '../utils.js'

export default function Post({ slug }) {
  const post = posts.find((p) => p.slug === slug)

  useEffect(() => {
    document.title = post ? `${post.title} — Asbin Poudel` : 'Not found — Asbin Poudel'
  }, [post])

  if (!post) {
    return (
      <main>
        <article className="post">
          <a className="back" href="#/blog">← Back to blog</a>
          <h1>Article not found</h1>
        </article>
      </main>
    )
  }

  return (
    <main>
      <article className="post">
        <a className="back" href="#/blog">← Back to blog</a>
        <div className="meta">
          {formatDate(post.date)} · {post.readTime} · {post.category}
        </div>
        <h1>{post.title}</h1>
        {/* post.content is your own trusted HTML from src/data/posts.js */}
        <div className="content" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </main>
  )
}
