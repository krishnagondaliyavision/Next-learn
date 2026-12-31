'use client';

import { useState } from 'react';
import type { SubmitEvent } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const { currentUser, register, login, logout } = useAuth();
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [isOk, setIsOk] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = isLogin ? login(email, password) : register(name, email, password);
    setMsg(res.message);
    setIsOk(res.success);
    if (res.success) {
      setName('');
      setEmail('');
      setPassword('');
    }
  };

  if (currentUser) {
    return (
      <div className="card form center">
        <h2>Welcome, {currentUser.name}</h2>
        <p className="muted">{currentUser.email}</p>
        <Link href="/">
          <button type="button">Go to Products</button>
        </Link>
        <button type="button" className="btn-light" onClick={logout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{isLogin ? 'Login' : 'User Registration'}</h2>
      {msg && <p className={`msg ${isOk ? 'msg-ok' : ''}`}>{msg}</p>}

      {!isLogin && (
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      )}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password (min 6 chars)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        minLength={6}
        required
      />

      <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
      <button
        type="button"
        className="btn-light"
        onClick={() => {
          setIsLogin(!isLogin);
          setMsg('');
        }}
      >
        {isLogin ? 'New user? Register' : 'Already registered? Login'}
      </button>
    </form>
  );
}
