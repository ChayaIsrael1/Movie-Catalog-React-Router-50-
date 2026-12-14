import { useAuth } from './auth.jsx'
import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

function Login() {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const location= useLocation();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    login(username);
  };

  return (
    <form onSubmit={handleLogin}>
      <label>Username</label>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  )
}

export default Login