import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const excerpt =
    post.content.length > 160 ? post.content.slice(0, 160) + '...' : post.content;

  return (
    <article className="card">
      <h2><Link to={`/posts/${post._id}`}>{post.title}</Link></h2>
      <p className="meta">
        by {post.author?.name || 'Unknown'} · {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <p>{excerpt}</p>
      <Link to={`/posts/${post._id}`} className="read-more">Read more →</Link>
    </article>
  );
}
