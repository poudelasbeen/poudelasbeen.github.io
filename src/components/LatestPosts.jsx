import PostCard from './PostCard.jsx'
import { sortedPosts } from '../data/posts.js'

export default function LatestPosts() {
  return (
    <section className="block" id="blog">
      <div className="wrap">
        <div className="sec-head">
          <h2>Latest articles</h2>
          <a href="#/blog">View all →</a>
        </div>
        <div className="grid">
          {sortedPosts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </div>
    </section>
  )
}
