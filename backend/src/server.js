
require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const { MONGODB_URI, JWT_SECRET, PORT = 5000 } = process.env;

mongoose.connect(MONGODB_URI).then(() => {
  if (!JWT_SECRET) throw new Error('JWT_SECRET is missing');
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
});