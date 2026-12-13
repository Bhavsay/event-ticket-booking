const { isPositiveInteger } = require('../validation');
const Event = require('../models/Event');
const AppError = require('../errors');

const FIELDS = ['code', 'name', 'venue', 'category', 'dateTime', 'price', 'availableSeats'];

// ignore any field a caller is not allowed to set
const pick = (data) =>
  Object.fromEntries(FIELDS.filter((f) => data[f] !== undefined).map((f) => [f, data[f]]));

const found = (event) => {
  if (!event) throw new AppError(404, 'Event not found');
  return event;
};

const updateById = async (id, changes) =>
  found(await Event.findByIdAndUpdate(id, changes, { returnDocument: 'after', runValidators: true }));

// treat user text literally, never as a regex pattern
const contains = (text) =>
  new RegExp(String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');

exports.create = (data) => Event.create(pick(data));
exports.listUpcoming = () => Event.find({ dateTime: { $gt: new Date() } }).sort('dateTime');
exports.update = (id, data) => updateById(id, pick(data));
exports.remove = async (id) => found(await Event.findByIdAndDelete(id));

exports.search = ({ name, venue, category, from, to, minPrice, maxPrice }) => {
  const filter = { dateTime: { $gt: new Date() } };
  if (name) filter.name = contains(name);
  if (venue) filter.venue = contains(venue);
  if (category) filter.category = String(category).toLowerCase();
  if (from) filter.dateTime.$gte = from;
  if (to) filter.dateTime.$lte = to;
  if (minPrice) filter.price = { $gte: minPrice };
  if (maxPrice) filter.price = { ...filter.price, $lte: maxPrice };
  return Event.find(filter).sort('dateTime');
};

exports.addSeats = async (id, seats) => {
  if (!Number.isInteger(seats) || seats < 1) {
    throw new AppError(400, 'Seats must be a whole number of at least 1');
  }
  return updateById(id, { $inc: { availableSeats: seats } });
};