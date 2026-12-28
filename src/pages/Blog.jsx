import { useEffect, useMemo, useState } from 'react'
import PostCard from '../components/PostCard.jsx'
import { sortedPosts } from '../data/posts.js'

export default function Blog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => { document.title = 'Blog — Asbin Poudel' }, [])

  const categories = useMemo(
    () => ['All', ...new Set(sortedPosts.map((p) => p.category))],
    []
  )

  const results = sortedPosts.filter((p) => {
    const text = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase()
    return (category === 'All' || p.category === category) && text.includes(query.toLowerCase())
  })

  return (
    <main className="wrap">
      <div className="page-head">
        <h1>Blog</h1>
        <p>Articles, notes and lessons from my work. Search or filter by category.</p>
      </div>

      <div className="tools">
        <input
          type="search"
          placeholder="Search articles..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="filters">
          {categories.map((c) => (
            <button key={c} className={c === category ? 'on' : ''} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid" style={{ paddingBottom: 80 }}>
        {results.length
          ? results.map((p) => <PostCard key={p.slug} post={p} />)
          : <p className="empty">No articles found.</p>}
      </div>
    </main>
  )
}
