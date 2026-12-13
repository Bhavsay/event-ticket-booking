import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage';

const savedUser = () => JSON.parse(localStorage.getItem('user') || 'null');

export default function App() {
  const [user, setUser] = useState(savedUser);

  function login({ token, user }) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  }

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 p-4">
        {user && (
          <nav className="mx-auto flex max-w-5xl justify-between">
            <span className="font-bold">Event Tickets</span>
            <button onClick={logout} className="text-indigo-600">Log out</button>
          </nav>
        )}
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <AuthPage onLogin={login} />} />
          <Route path="/" element={user
            ? <p className="mt-10 text-center">Welcome, {user.name}</p>
            : <Navigate to="/login" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
