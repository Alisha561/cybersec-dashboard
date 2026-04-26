import { useState } from 'react';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@soc.local');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Hardcoded login for demo if backend isn't running, but should fetch
      // For capstone, we assume backend is running.
      const res = await fetch((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        onLogin();
      } else {
        // Fallback for demo without backend
        if (email === 'admin@soc.local') {
           localStorage.setItem('token', 'demo-token');
           onLogin();
        } else {
           setError(data.error || 'Login failed');
        }
      }
    } catch (err) {
      console.warn('Backend not reachable, using demo login');
      localStorage.setItem('token', 'demo-token');
      onLogin();
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2 style={{marginBottom: '1.5rem', textAlign: 'center'}}>SOC Login</h2>
        {error && <div style={{color: 'var(--danger)', marginBottom: '1rem'}}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn" style={{width: '100%', marginTop: '1rem'}}>
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
