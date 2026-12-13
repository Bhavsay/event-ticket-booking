import { useEffect, useState } from 'react';
import { api } from '../api';

const field = 'rounded-lg border border-slate-300 bg-white p-2';
const FIELDS = [
  ['code', 'Event code'], ['name', 'Event name'], ['venue', 'Venue'], ['category', 'Category'],
  ['dateTime', 'Date and time', 'datetime-local'], ['price', 'Ticket price', 'number'],
  ['availableSeats', 'Seats', 'number'],
];

// datetime-local inputs expect local time without a zone
const toLocal = (iso) => {
  const date = new Date(iso);
  return new Date(date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export default function AdminPage() {
  const [events, setEvents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);

  useEffect(() => {
    api('/events').then(setEvents).catch((err) => setError(err.message));
  }, [version]);

  async function run(action) {
    try {
      await action();
      setError('');
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  function save(e) {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form));
    body.dateTime = new Date(body.dateTime).toISOString();
    run(async () => {
      await api(editing ? `/events/${editing._id}` : '/events',
        { method: editing ? 'PUT' : 'POST', body });
      setEditing(null);
      form.reset();
    });
  }

  function addSeats(e, id) {
    e.preventDefault();
    const form = e.target;
    run(async () => {
      await api(`/events/${id}/add-seats`,
        { method: 'POST', body: { seats: Number(new FormData(form).get('seats')) } });
      form.reset();
    });
  }

  function remove(id) {
    if (window.confirm('Delete this event?')) run(() => api(`/events/${id}`, { method: 'DELETE' }));
  }

  // seats are changed only through "add seats" after creation, so bookings are never overwritten
  const fields = editing ? FIELDS.filter(([key]) => key !== 'availableSeats') : FIELDS;

  return (
    <main className="mx-auto mt-6 max-w-5xl space-y-4">
      <h1 className="text-2xl font-bold">{editing ? 'Edit event' : 'Add event'}</h1>
      <form key={editing?._id || 'new'} onSubmit={save} className="grid gap-2 sm:grid-cols-4">
        {fields.map(([key, label, type = 'text']) => (
          <input key={key} name={key} type={type} placeholder={label} aria-label={label} required
            min={type === 'number' ? 0 : undefined} className={field}
            defaultValue={editing ? (key === 'dateTime' ? toLocal(editing[key]) : editing[key]) : ''} />
        ))}
        <button className="rounded-lg bg-indigo-600 p-2 text-white">Save</button>
        {editing && <button type="button" onClick={() => setEditing(null)}>Cancel edit</button>}
      </form>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      {events.map((event) => (
        <article key={event._id} className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow">
          <p className="flex-1">
            <b>{event.name}</b> ({event.code}) · {event.availableSeats} seats
          </p>
          <form onSubmit={(e) => addSeats(e, event._id)} className="flex gap-2">
            <input name="seats" type="number" min="1" required placeholder="Seats"
              aria-label={`Seats to add to ${event.name}`} className={`${field} w-24`} />
            <button className="text-indigo-600">Add seats</button>
          </form>
          <button onClick={() => setEditing(event)} className="text-indigo-600">Edit</button>
          <button onClick={() => remove(event._id)} className="text-red-600">Delete</button>
        </article>
      ))}
    </main>
  );
}

