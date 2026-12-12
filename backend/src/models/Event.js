const { Schema, model } = require('mongoose');

const text = { type: String, required: true, trim: true };
const wholeNumber = { validator: Number.isInteger, message: 'Seats must be a whole number' };

module.exports = model('Event', new Schema({
  code: { ...text, unique: true, uppercase: true },
  name: text,
  venue: text,
  category: { ...text, lowercase: true },
  dateTime: { type: Date, required: true },
  price: { type: Number, required: true, min: 0 },
  availableSeats: { type: Number, required: true, min: 0, validate: wholeNumber },
}));