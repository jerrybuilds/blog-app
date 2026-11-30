import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function PostDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/posts/${id}`)
      .then(setPost)
      .catch((err) => setError(err.message));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api(`/posts/${id}`, { method: 'DELETE', token });
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!post) return <p className="info">Loading...</p>;

  const isOwner = user && post.author && user.id === post.author._id;

  return (
    <article className="card">
      <h1>{post.title}</h1>
      <p className="meta">
        by {post.author?.name || 'Unknown'} · {new Date(post.createdAt).toLocaleString()}
      </p>
      <p className="content">{post.content}</p>
      {isOwner && (
        <div className="actions">
          <Link to={`/edit/${post._id}`} className="btn">Edit</Link>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      )}
      <Link to="/" className="read-more">← Back to all posts</Link>
    </article>
  );
}
