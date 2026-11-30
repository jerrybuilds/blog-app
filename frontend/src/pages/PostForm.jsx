import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

// Same component create (/create) aur edit (/edit/:id) dono ke liye
export default function PostForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { token } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    api(`/posts/${id}`)
      .then((p) => setForm({ title: p.title, content: p.content }))
      .catch((err) => setError(err.message));
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const post = await api(isEdit ? `/posts/${id}` : '/posts', {
        method: isEdit ? 'PUT' : 'POST',
        body: form,
        token,
      });
      navigate(`/posts/${post._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h1>{isEdit ? 'Edit post' : 'Write a new post'}</h1>
      {error && <p className="error">{error}</p>}
      <input className="input" name="title" placeholder="Title" maxLength={150}
        value={form.title} onChange={handleChange} required />
      <textarea className="input" name="content" placeholder="Write your story..." rows={12}
        value={form.content} onChange={handleChange} required />
      <button className="btn" disabled={busy}>
        {busy ? 'Saving...' : isEdit ? 'Update' : 'Publish'}
      </button>
    </form>
  );
}
