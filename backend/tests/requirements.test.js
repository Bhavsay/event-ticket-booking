// Extra coverage for the assessment's requirements (written after the implementation)
const request = require('supertest');
const jwt = require('jsonwebtoken');
const { Types } = require('mongoose');
const app = require('../src/app');
const db = require('./db');

process.env.JWT_SECRET = 'test-secret';
const id = () => new Types.ObjectId().toString();
const token = (claims) => `Bearer ${jwt.sign(claims, 'test-secret')}`;
const call = (method, url, role = 'admin', sub = id()) =>
  request(app)[method](url).set('Authorization', token({ sub, role }));
const event = (changes) => ({
  code: 'ROCK1', name: 'Rock Night', venue: 'City Hall', category: 'concert',
  dateTime: new Date(Date.now() + 86400000), price: 500, availableSeats: 10, ...changes,
});
const create = (changes) => call('post', '/api/events').send(event(changes));
const book = (eventId, tickets, sub) =>
  call('post', `/api/events/${eventId}/book`, 'user', sub).send({ tickets });

beforeAll(async () => { await db.connect(); }, 120000);
beforeEach(db.syncIndexes);
afterEach(db.clear);
afterAll(db.close);

describe('access rules', () => {
  it.each([
    ['get', '/api/events'], ['get', '/api/events/search'], ['post', '/api/events'],
    ['put', `/api/events/${id()}`], ['delete', `/api/events/${id()}`],
    ['post', `/api/events/${id()}/book`], ['post', `/api/events/${id()}/add-seats`],
    ['get', '/api/bookings/me'], ['post', `/api/bookings/${id()}/cancel`],
  ])('requires a token for %s %s', async (method, url) => {
    expect((await request(app)[method](url)).status).toBe(401);
  });

  it('rejects a forged token', async () => {
    const forged = `Bearer ${jwt.sign({ sub: id(), role: 'admin' }, 'wrong-secret')}`;
    const res = await request(app).get('/api/events').set('Authorization', forged);
    expect(res.status).toBe(401);
  });

  it('rejects an expired token', async () => {
    const expired = token({ sub: id(), role: 'user', exp: Math.floor(Date.now() / 1000) - 60 });
    const res = await request(app).get('/api/events').set('Authorization', expired);
    expect(res.status).toBe(401);
  });

  it.each([
    ['put', `/api/events/${id()}`], ['delete', `/api/events/${id()}`],
    ['post', `/api/events/${id()}/add-seats`],
  ])('forbids a normal user to %s %s', async (method, url) => {
    expect((await call(method, url, 'user')).status).toBe(403);
  });
});

describe('registration and login', () => {
  const send = (path, body) => request(app).post(`/api/auth/${path}`).send(body);

  it('rejects a login for an unknown email', async () => {
    const res = await send('login', { email: 'nobody@example.com', password: 'password123' });
    expect(res.status).toBe(401);
  });

  it('rejects a short password', async () => {
    const res = await send('register', { name: 'A', email: 'a@example.com', password: 'short' });
    expect(res.status).toBe(400);
  });
});

describe('event details', () => {
  it('gives every event a unique ID and all required fields', async () => {
    const first = (await create()).body;
    const second = (await create({ code: 'JAZZ1' })).body;
    expect(first._id).toBeDefined();
    expect(first._id).not.toBe(second._id);
    expect(first).toMatchObject({
      code: 'ROCK1', name: 'Rock Night', venue: 'City Hall',
      category: 'concert', price: 500, availableSeats: 10,
    });
    expect(first.dateTime).toBeDefined();
  });

  it('rejects an event with missing fields', async () => {
    expect((await call('post', '/api/events').send({ code: 'X1' })).status).toBe(400);
  });

  it('treats event codes as the same regardless of letter case', async () => {
    await create();
    expect((await create({ code: 'rock1' })).status).toBe(409);
  });

  it('rejects a fractional seat count', async () => {
    expect((await create({ availableSeats: 1.5 })).status).toBe(400);
  });
});

describe('booking edge cases', () => {
  it('allows booking the last seats, then rejects more', async () => {
    const { body } = await create();
    expect((await book(body._id, 10)).status).toBe(201);
    expect((await book(body._id, 1)).status).toBe(400);
  });

  it('returns 404 for an unknown event', async () => {
    expect((await book(id(), 1)).status).toBe(404);
  });

  it('rejects a request without a ticket count', async () => {
    const { body } = await create();
    expect((await book(body._id, undefined)).status).toBe(400);
  });

  it('records which user booked which event', async () => {
    const { body } = await create();
    const user = id();
    const res = await book(body._id, 1, user);
    expect(res.body).toMatchObject({ user, event: body._id });
  });

  it('returns 404 when cancelling an unknown booking', async () => {
    expect((await call('post', `/api/bookings/${id()}/cancel`, 'user')).status).toBe(404);
  });
});