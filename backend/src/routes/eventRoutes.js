const router = require('express').Router();
const events = require('../services/eventService');
const bookings = require('../services/bookingService');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.use(authenticate);

router.get('/', async (req, res) => res.json(await events.listUpcoming()));
router.get('/search', async (req, res) => res.json(await events.search(req.query)));

router.post('/', requireAdmin, async (req, res) => {
  res.status(201).json(await events.create(req.body || {}));
});

router.put('/:id', requireAdmin, async (req, res) => {
  res.json(await events.update(req.params.id, req.body || {}));
});

router.delete('/:id', requireAdmin, async (req, res) => {
  await events.remove(req.params.id);
  res.status(204).end();
});

router.post('/:id/add-seats', requireAdmin, async (req, res) => {
  res.json(await events.addSeats(req.params.id, req.body?.seats));
});

router.post('/:id/book', async (req, res) => {
  res.status(201).json(await bookings.book(req.user.sub, req.params.id, req.body?.tickets));
});

module.exports = router;