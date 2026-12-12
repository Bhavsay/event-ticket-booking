const request = require('supertest');
const jwt = require('jsonwebtoken');
const { Types } = require('mongoose');
const app = require('../src/app');
const db = require('./db');

process.env.JWT_SECRET = 'test-secret';
const auth = (role) =>
  `Bearer ${jwt.sign({ sub: new Types.ObjectId().toString(), role }, 'test-secret')}`;
const call = (method, url, role = 'admin') =>
  request(app)[method](url).set('Authorization', auth(role));
const event = (changes) => ({
  code: 'ROCK1', name: 'Rock Night', venue: 'City Hall', category: 'concert',
  dateTime: new Date(Date.now() + 86400000), price: 500, availableSeats: 100, ...changes,
});
const create = (changes) => call('post', '/api/events').send(event(changes));

beforeAll(async () => { await db.connect(); }, 120000);
beforeEach(db.syncIndexes);
afterEach(db.clear);
afterAll(db.close);

describe('events API', () => {
  it('requires a token', async () => {
    expect((await request(app).get('/api/events')).status).toBe(401);
  });
  it('stops normal users from creating events', async () => {
    expect((await call('post', '/api/events', 'user').send(event())).status).toBe(403);
  });
  it('lets an admin create an event', async () => {
    const res = await create();
    expect(res.status).toBe(201);
    expect(res.body.code).toBe('ROCK1');
  });
  it('rejects a duplicate code on create and update', async () => {
    await create();
    const other = await create({ code: 'JAZZ1' });
    expect((await create()).status).toBe(409);
    const res = await call('put', `/api/events/${other.body._id}`).send({ code: 'ROCK1' });
    expect(res.status).toBe(409);
  });
  it('rejects a negative price', async () => {
    expect((await create({ price: -1 })).status).toBe(400);
  });
  it('lists only upcoming events', async () => {
    await create();
    await create({ code: 'OLD1', dateTime: new Date(Date.now() - 86400000) });
    const res = await call('get', '/api/events', 'user');
    expect(res.body.map((e) => e.code)).toEqual(['ROCK1']);
  });
  it('updates and deletes an event', async () => {
    const { body } = await create();
    const updated = await call('put', `/api/events/${body._id}`).send({ venue: 'Arena' });
    expect(updated.body.venue).toBe('Arena');
    expect((await call('delete', `/api/events/${body._id}`)).status).toBe(204);
    expect((await call('delete', `/api/events/${body._id}`)).status).toBe(404);
  });
  it('adds only a positive whole number of seats', async () => {
    const { body } = await create();
    const add = (seats) => call('post', `/api/events/${body._id}/add-seats`).send({ seats });
    expect((await add(50)).body.availableSeats).toBe(150);
    expect((await add(0)).status).toBe(400);
    expect((await add(1.5)).status).toBe(400);
  });
});