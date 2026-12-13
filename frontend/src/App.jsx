import { useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import EventsPage from './pages/EventsPage';
import BookingsPage from './pages/BookingsPage';
import AdminPage from './pages/AdminPage';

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

  // send signed-out visitors to the login page
  const protect = (page) => (user ? page : <Navigate to="/login" />);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 p-4">
        {user && (
          <nav className="mx-auto flex max-w-5xl justify-between gap-4">
            <Link to="/" className="font-bold">Event Tickets</Link>
            <div className="flex gap-4">
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <Link to="/bookings">My Bookings</Link>
              <button onClick={logout} className="text-indigo-600">Log out</button>
            </div>
          </nav>
        )}
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <AuthPage onLogin={login} />} />
          <Route path="/" element={protect(<EventsPage />)} />
          <Route path="/bookings" element={protect(<BookingsPage />)} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminPage /> : <Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}