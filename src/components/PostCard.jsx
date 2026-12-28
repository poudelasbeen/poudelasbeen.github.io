import { formatDate } from '../utils.js'

export default function PostCard({ post }) {
  return (
    <a className="card" href={`#/post/${encodeURIComponent(post.slug)}`}>
      <div className="thumb">{post.title.charAt(0)}</div>
      <div className="body">
        <div className="meta">{formatDate(post.date)} · {post.readTime}</div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="tags"><span className="tag">{post.category}</span></div>
      </div>
    </a>
  )
}
