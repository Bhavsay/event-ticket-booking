require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Event = require('../src/models/Event');

const inDays = (days) => new Date(Date.now() + days * 86400000);
const samples = [
  { code: 'ROCK1', name: 'Rock Night', venue: 'City Hall', category: 'concert', price: 500, availableSeats: 100, dateTime: inDays(7) },
  { code: 'CRIC1', name: 'Cricket Final', venue: 'VCA Stadium', category: 'sports', price: 1500, availableSeats: 2, dateTime: inDays(14) },
  { code: 'TECH1', name: 'Tech Summit', venue: 'Convention Centre', category: 'conference', price: 800, availableSeats: 0, dateTime: inDays(21) },
];

async function seed(adminEmail) {
  await mongoose.connect(process.env.MONGODB_URI);
  if (adminEmail) {
    const result = await User.updateOne({ email: adminEmail.toLowerCase() }, { role: 'admin' });
    console.log(result.matchedCount ? 'Admin role granted' : 'No user with that email');
  }
  for (const sample of samples) {
    await Event.updateOne({ code: sample.code }, { $setOnInsert: sample }, { upsert: true });
  }
  console.log('Sample events ready');
  await mongoose.disconnect();
}

seed(process.argv[2]);