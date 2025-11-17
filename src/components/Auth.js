import React, { useState } from 'react';
import '../styles/authPro.css';


function Auth({ onLogin }) {
  const [mode, setMode] = useState('login'); 
  const [form, setForm] = useState({ username: '', password: '', email: '' });
  const [error, setError] = useState('');

  const toggleMode = () => {
    setError('');
    setForm({ username: '', password: '', email: '' });
    setMode(mode === 'login' ? 'signup' : 'login');
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = () => {
    if (!form.username || !form.password) {
      setError('Please fill all fields');
      return;
    }
    
    onLogin({ username: form.username });
  };

  const handleSignup = () => {
    if (!form.username || !form.password || !form.email) {
      setError('Please fill all fields');
      return;
    }
    // Store user locally - demo only
    localStorage.setItem('users', JSON.stringify([{ username: form.username, email: form.email, password: form.password }]));
    alert('Signup successful. Please login.');
    setMode('login');
    setForm({ username: '', password: '', email: '' });
    setError('');
  };

  return (
    <div className="auth-container">
      <h2>{mode === 'login' ? 'Login' : 'Sign Up'}</h2>
      {error && <p className="error-msg">{error}</p>}
      <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} />
      {mode === 'signup' && (
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      )}
      <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
      {mode === 'login' ? (
        <button onClick={handleLogin}>Login</button>
      ) : (
        <button onClick={handleSignup}>Sign Up</button>
      )}
      <p className="toggle-text">
        {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
        <span onClick={toggleMode} className="toggle-link">{mode === 'login' ? 'Sign Up' : 'Login'}</span>
      </p>
    </div>
  );
}

export default Auth;
