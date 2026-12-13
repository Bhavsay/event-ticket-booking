import { useState } from 'react';
import { api } from '../api';

const input = 'w-full rounded-lg border border-slate-300 p-3';

export default function AuthPage({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    const body = Object.fromEntries(new FormData(e.target));
    try {
      onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, { method: 'POST', body }));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-16 max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow">
      <h1 className="text-2xl font-bold">{isNew ? 'Create account' : 'Log in'}</h1>
      {isNew && <input name="name" placeholder="Name" aria-label="Name" required className={input} />}
      <input name="email" type="email" placeholder="Email" aria-label="Email" required className={input} />
      <input name="password" type="password" placeholder="Password" aria-label="Password"
        minLength={isNew ? 8 : undefined} required className={input} />
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <button className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white">
        {isNew ? 'Register' : 'Log in'}
      </button>
      <button type="button" onClick={() => setIsNew(!isNew)} className="w-full text-indigo-600">
        {isNew ? 'I already have an account' : 'Create an account'}
      </button>
    </form>
  );
}