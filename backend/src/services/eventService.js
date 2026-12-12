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

exports.create = (data) => Event.create(pick(data));
exports.listUpcoming = () => Event.find({ dateTime: { $gt: new Date() } }).sort('dateTime');
exports.update = (id, data) => updateById(id, pick(data));
exports.remove = async (id) => found(await Event.findByIdAndDelete(id));

exports.addSeats = async (id, seats) => {
  if (!Number.isInteger(seats) || seats < 1) {
    throw new AppError(400, 'Seats must be a whole number of at least 1');
  }
  return updateById(id, { $inc: { availableSeats: seats } });
};