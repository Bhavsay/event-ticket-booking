import { useEffect, useState } from 'react';
import { api } from '../api';
import EventCard from '../components/EventCard';

const field = 'rounded-lg border border-slate-300 bg-white p-2';
const toIso = (date, time) => new Date(`${date}T${time}`).toISOString();

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({});
  const [version, setVersion] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const query = new URLSearchParams(filters).toString();
    api(query ? `/events/search?${query}` : '/events')
      .then((data) => { setEvents(data); setError(''); })
      .catch((err) => setError(err.message));
  }, [filters, version]);

  function search(e) {
    e.preventDefault();
    const values = Object.fromEntries([...new FormData(e.target)].filter(([, v]) => v));
    if (values.from) values.from = toIso(values.from, '00:00:00');
    if (values.to) values.to = toIso(values.to, '23:59:59');
    setFilters(values);
  }

  return (
    <main className="mx-auto mt-6 max-w-5xl space-y-6">
      <form onSubmit={search} className="grid gap-2 sm:grid-cols-4">
        <input name="name" placeholder="Event name" aria-label="Event name" className={field} />
        <input name="venue" placeholder="Venue" aria-label="Venue" className={field} />
        <select name="category" aria-label="Category" className={field}>
          <option value="">All categories</option>
          {['concert', 'conference', 'sports', 'theatre'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="minPrice" type="number" min="0" placeholder="Min price" aria-label="Min price" className={field} />
        <input name="maxPrice" type="number" min="0" placeholder="Max price" aria-label="Max price" className={field} />
        <input name="from" type="date" aria-label="From date" className={field} />
        <input name="to" type="date" aria-label="To date" className={field} />
        <div className="flex gap-2">
          <button className="flex-1 rounded-lg bg-indigo-600 text-white">Search</button>
          <button type="reset" onClick={() => setFilters({})} className="px-3">Clear</button>
        </div>
      </form>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      {!error && events.length === 0 && <p>No events found.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} onBooked={() => setVersion((v) => v + 1)} />
        ))}
      </div>
    </main>
  );
}