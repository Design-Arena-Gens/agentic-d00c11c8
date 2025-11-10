import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './AccountPage.css';

function AccountPage() {
  const { user, login, register, logout, loading } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.from) {
      setMode('login');
    }
  }, [location.state]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
      navigate('/account');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container account-page account-page--loading">
        Loading your account...
      </div>
    );
  }

  if (user) {
    return (
      <div className="container account-page">
        <header>
          <h1>Welcome back, {user.name}</h1>
          <p>Manage your profile, view orders, and access premium support.</p>
        </header>
        <section className="account-page__card">
          <h2>Profile</h2>
          <ul>
            <li>
              <span>Name</span>
              <span>{user.name}</span>
            </li>
            <li>
              <span>Email</span>
              <span>{user.email}</span>
            </li>
            <li>
              <span>Role</span>
              <span>{user.role}</span>
            </li>
          </ul>
          <div className="account-page__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => navigate('/account/orders')}
            >
              View order history
            </button>
            <button type="button" onClick={logout}>
              Sign out
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="container account-page">
      <div className="account-page__auth-card">
        <div className="account-page__tabs">
          <button
            type="button"
            className={mode === 'login' ? 'is-active' : ''}
            onClick={() => setMode('login')}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'is-active' : ''}
            onClick={() => setMode('register')}
          >
            Create account
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label>
              Name
              <input
                required
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
              />
            </label>
          )}
          <label>
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, email: event.target.value }))
              }
            />
          </label>
          <label>
            Password
            <input
              required
              type="password"
              minLength={8}
              value={form.password}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, password: event.target.value }))
              }
            />
          </label>
          <button type="submit" className="btn btn--primary">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
          {error && <div className="alert alert--danger">{error}</div>}
        </form>
      </div>
    </div>
  );
}

export default AccountPage;
