'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setLoading(true);
    // TODO: Connect to backend auth API
    setTimeout(() => {
      setLoading(false);
      alert('Signup feature coming soon!');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="border border-neutral-200 p-8 w-full max-w-md">
        <h1 className="text-24 font-medium text-center mb-8 text-neutral-900">Create your account</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-14 font-medium text-neutral-900 mb-2">Full name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 border border-neutral-200 focus:outline-none focus:border-neutral-900"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-14 font-medium text-neutral-900 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-neutral-200 focus:outline-none focus:border-neutral-900"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-14 font-medium text-neutral-900 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-neutral-200 focus:outline-none focus:border-neutral-900"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-14 font-medium text-neutral-900 mb-2">Confirm password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-neutral-200 focus:outline-none focus:border-neutral-900"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: loading ? '#E8E8E8' : '#0F0F0F',
              color: loading ? '#4B5563' : '#FFFFFF',
            }}
            className="w-full py-3 font-medium text-16 transition-all disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center mt-6 text-14 text-neutral-600">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-neutral-900 hover:underline font-medium">
            Sign in
          </Link>
        </p>

        <Link href="/" className="block text-center mt-4 text-14 text-neutral-600 hover:text-neutral-900">
          Back to home
        </Link>
      </div>
    </div>
  );
}
