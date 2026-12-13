const request = require('supertest');
const jwt = require('jsonwebtoken');
const { Types } = require('mongoose');
const app = require('../src/app');
const Event = require('../src/models/Event');
const db = require('./db');

process.env.JWT_SECRET = 'test-secret';
const newUser = () =>
  `Bearer ${jwt.sign({ sub: new Types.ObjectId().toString(), role: 'user' }, 'test-secret')}`;
const inDays = (days) => new Date(Date.now() + days * 86400000);
const createEvent = (changes) => Event.create({
  code: 'ROCK1', name: 'Rock Night', venue: 'City Hall', category: 'concert',
  dateTime: inDays(1), price: 500, availableSeats: 100, ...changes,
});
const book = (user, event, tickets) =>
  request(app).post(`/api/events/${event.id}/book`).set('Authorization', user).send({ tickets });
const cancel = (user, id) =>
  request(app).post(`/api/bookings/${id}/cancel`).set('Authorization', user);
const mine = (user) => request(app).get('/api/bookings/me').set('Authorization', user);
const seats = async (event) => (await Event.findById(event.id)).availableSeats;

beforeAll(async () => { await db.connect(); }, 120000);
beforeEach(db.syncIndexes);
afterEach(db.clear);
afterAll(db.close);

describe('booking', () => {
  it('stores the booking and reduces seats', async () => {
    const event = await createEvent();
    const res = await book(newUser(), event, 2);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ tickets: 2, totalPrice: 1000, status: 'confirmed' });
    expect(res.body.createdAt).toBeDefined();
    expect(await seats(event)).toBe(98);
  });

  it.each([0, -1, 1.5, '2', 101])('rejects %p tickets without changing seats', async (tickets) => {
    const event = await createEvent();
    expect((await book(newUser(), event, tickets)).status).toBe(400);
    expect(await seats(event)).toBe(100);
  });

  it('rejects a past event', async () => {
    const event = await createEvent({ dateTime: inDays(-1) });
    expect((await book(newUser(), event, 1)).status).toBe(400);
  });

  it('never oversells when requests arrive together', async () => {
    const event = await createEvent({ availableSeats: 5 });
    const results = await Promise.all([book(newUser(), event, 3), book(newUser(), event, 3)]);
    expect(results.map((r) => r.status).sort()).toEqual([201, 400]);
    expect(await seats(event)).toBe(2);
  });

  it('keeps the price paid and shows only my bookings', async () => {
    const event = await createEvent();
    const user = newUser();
    await book(user, event, 2);
    await Event.updateOne({ _id: event.id }, { price: 900 });
    expect((await mine(user)).body.map((b) => b.totalPrice)).toEqual([1000]);
    expect((await mine(newUser())).body).toEqual([]);
  });
});

describe('cancellation', () => {
  it('lets only the owner cancel, once, and restores seats', async () => {
    const event = await createEvent();
    const owner = newUser();
    const { body } = await book(owner, event, 5);
    expect((await cancel(newUser(), body._id)).status).toBe(403);
    expect((await cancel(owner, body._id)).body.status).toBe('cancelled');
    expect((await cancel(owner, body._id)).status).toBe(409);
    expect(await seats(event)).toBe(100);
  });

  it('is not allowed after the event starts', async () => {
    const event = await createEvent();
    const owner = newUser();
    const { body } = await book(owner, event, 1);
    await Event.updateOne({ _id: event.id }, { dateTime: inDays(-1) });
    expect((await cancel(owner, body._id)).status).toBe(400);
    expect(await seats(event)).toBe(99);
  });
});