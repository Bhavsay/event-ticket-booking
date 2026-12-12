const request = require('supertest');
const app = require('../src/app');
const db = require('./db');

process.env.JWT_SECRET = 'test-secret';
const user = { name: 'Asha', email: 'asha@example.com', password: 'password123' };
const register = (body = user) => request(app).post('/api/auth/register').send(body);
const login = (body) => request(app).post('/api/auth/login').send(body);

beforeAll(async () => {
  await db.connect();
  await db.syncIndexes();
}, 120000);
afterEach(db.clear);
afterAll(db.close);

describe('POST /api/auth/register', () => {
  it('returns a token and never exposes the password', async () => {
    const res = await register();
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.password).toBeUndefined();
    expect(res.body.user.passwordHash).toBeUndefined();
  });

  it('does not let a caller choose the admin role', async () => {
    const res = await register({ ...user, role: 'admin' });
    expect(res.body.user.role).toBe('user');
  });

  it('rejects a duplicate email', async () => {
    await register();
    expect((await register()).status).toBe(409);
  });

  it('rejects missing fields', async () => {
    expect((await register({ email: user.email })).status).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  it('returns a token for valid credentials', async () => {
    await register();
    const res = await login(user);
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('rejects a wrong password', async () => {
    await register();
    const res = await login({ ...user, password: 'wrong-password' });
    expect(res.status).toBe(401);
  });
});