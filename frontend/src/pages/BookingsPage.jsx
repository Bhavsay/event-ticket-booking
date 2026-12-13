import { useEffect, useState } from 'react';
import { api } from '../api';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/bookings/me').then(setBookings).catch((err) => setError(err.message));
  }, [version]);

  async function cancel(id) {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api(`/bookings/${id}/cancel`, { method: 'POST' });
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="mx-auto mt-6 max-w-3xl space-y-3">
      <h1 className="text-2xl font-bold">My Bookings</h1>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map((b) => (
        <article key={b._id} className="flex justify-between gap-4 rounded-xl bg-white p-4 shadow">
          <div>
            <h2 className="font-bold">{b.event?.name || 'Event no longer available'}</h2>
            <p>{b.tickets} ticket(s) · ₹{b.totalPrice} · {b.status}</p>
            <p className="text-sm text-slate-500">Booked {new Date(b.createdAt).toLocaleString()}</p>
          </div>
          {b.status === 'confirmed' && b.event && new Date(b.event.dateTime) > new Date() && (
            <button onClick={() => cancel(b._id)} className="text-red-600">Cancel</button>
          )}
        </article>
      ))}
    </main>
  );
}