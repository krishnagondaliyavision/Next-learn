'use client';

import { useState } from 'react';
import type { SubmitEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { currentUser, register, login, logout } = useAuth();

  const [open, setOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = isLogin ? login(email, password) : register(name, email, password);
    if (res.success) {
      setOpen(false);
      setName('');
      setEmail('');
      setPassword('');
      setMessage('');
    } else {
      setMessage(res.message);
    }
  };

  return (
    <>
      <nav className="bar">
        <Link href="/" className="brand">
          Next-Learn
        </Link>

        <div className="nav-links">
          <Link href="/" className={pathname === '/' ? 'active' : ''}>
            Products
          </Link>
          <Link href="/history" className={pathname === '/history' ? 'active' : ''}>
            History
          </Link>
          <Link href="/cart" className={pathname === '/cart' ? 'active' : ''}>
            Cart ({totalItems})
          </Link>
          <Link href="/register" className={pathname === '/register' ? 'active' : ''}>
            Account
          </Link>

          {currentUser ? (
            <>
              <span>Hi, {currentUser.name}</span>
              <button type="button" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setOpen(true)}>
              Register
            </button>
          )}
        </div>
      </nav>

      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isLogin ? 'Login' : 'Register'}</h2>
            {message && <p className="msg">{message}</p>}
            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <input
                  type="text"
                  placeholder="Your name"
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
              <button type="submit">{isLogin ? 'Login' : 'Create Account'}</button>
            </form>
            <button
              type="button"
              className="btn-light"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage('');
              }}
            >
              {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
            </button>{' '}
            <button type="button" className="btn-light" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
