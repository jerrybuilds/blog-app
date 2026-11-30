import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api('/auth/register', { method: 'POST', body: form });
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h1>Sign up</h1>
      {error && <p className="error">{error}</p>}
      <input className="input" name="name" placeholder="Name"
        value={form.name} onChange={handleChange} required />
      <input className="input" type="email" name="email" placeholder="Email"
        value={form.email} onChange={handleChange} required />
      <input className="input" type="password" name="password" placeholder="Password (min 6 chars)"
        value={form.password} onChange={handleChange} minLength={6} required />
      <button className="btn" disabled={busy}>{busy ? 'Please wait...' : 'Create account'}</button>
      <p className="info">Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}
