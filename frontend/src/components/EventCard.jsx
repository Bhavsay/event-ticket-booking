import { useState } from 'react';
import { api } from '../api';

export default function EventCard({ event, onBooked }) {
  const [tickets, setTickets] = useState(1);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const started = new Date(event.dateTime) <= new Date();
  const soldOut = event.availableSeats === 0;

  async function book(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api(`/events/${event._id}/book`, { method: 'POST', body: { tickets: Number(tickets) } });
      setMessage('Booking confirmed!');
      onBooked();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="space-y-2 rounded-2xl bg-white p-5 shadow">
      <p className="text-sm font-semibold uppercase text-indigo-600">{event.category}</p>
      <h2 className="text-xl font-bold">{event.name}</h2>
      <p>{event.venue}</p>
      <p>{new Date(event.dateTime).toLocaleString()}</p>
      <p>₹{event.price} · {event.availableSeats} seats left</p>
      <form onSubmit={book} className="flex gap-2">
        <input type="number" min="1" max={event.availableSeats} value={tickets} required
          aria-label="Tickets" disabled={soldOut || started}
          onChange={(e) => setTickets(e.target.value)} className="w-20 rounded-lg border p-2" />
        <button disabled={busy || soldOut || started}
          className="flex-1 rounded-lg bg-indigo-600 text-white disabled:bg-slate-400">
          {soldOut ? 'Sold out' : started ? 'Started' : 'Book'}
        </button>
      </form>
      {message && <p role="status">{message}</p>}
    </article>
  );
}