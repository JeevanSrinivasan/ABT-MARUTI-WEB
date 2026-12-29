import React, { useEffect, useState } from 'react';

export function AdminLoginModal({ open, onClose, onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    setError('');
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password.');
      return;
    }
    if (username.trim() !== 'ABTHUB' || password !== 'ABT1984') {
      setError('Invalid username or password.');
      return;
    }
    setError('');
    setUsername('');
    setPassword('');
    onLoginSuccess({ username: username.trim() });
  };

  return (
    <div
      className="admin-login-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="admin-login-card">
        <div className="admin-login-header">
          <span className="admin-login-badge">
            <i className="fa-solid fa-shield-halved" aria-hidden="true" />
            <span>Frontend Demo Portal</span>
          </span>
          <h3 id="admin-login-title" className="admin-login-title">
            ABT Maruti Admin Login
          </h3>
          <p className="admin-login-sub">
            Sign in to view and edit Sales &amp; True Value landing page details
            locally.
          </p>
          <button
            type="button"
            className="admin-login-close"
            aria-label="Close admin login"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="admin-login-body">
          <form onSubmit={handleSubmit} noValidate>
            <div className="admin-field">
              <label htmlFor="admin-username" className="admin-label">
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                className="admin-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="admin-password" className="admin-label">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                className="admin-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>

            {error && (
              <p className="abt-field-error is-dark-text" style={{ marginBottom: 12 }}>
                {error}
              </p>
            )}

            <button type="submit" className="admin-login-submit">
              <i className="fa-solid fa-right-to-bracket" aria-hidden="true" />
              <span>Open Admin Panel</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
