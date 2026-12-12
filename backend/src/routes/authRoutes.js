const router = require('express').Router();
const authService = require('../services/authService');

router.post('/register', async (req, res) => {
  res.status(201).json(await authService.register(req.body || {}));
});

router.post('/login', async (req, res) => {
  res.json(await authService.login(req.body || {}));
});

module.exports = router;