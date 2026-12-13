const router = require('express').Router();
const bookings = require('../services/bookingService');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/me', async (req, res) => res.json(await bookings.listMine(req.user.sub)));

router.post('/:id/cancel', async (req, res) => {
  res.json(await bookings.cancel(req.user.sub, req.params.id));
});

module.exports = router;