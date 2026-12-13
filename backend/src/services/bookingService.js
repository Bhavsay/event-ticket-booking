const { isPositiveInteger } = require('../validation');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const AppError = require('../errors');

const hasStarted = (event) => event.dateTime <= new Date();

const explainRefusal = async (eventId) => {
  const event = await Event.findById(eventId);
  if (!event) return new AppError(404, 'Event not found');
  if (hasStarted(event)) return new AppError(400, 'This event has already started');
  return new AppError(400, 'Not enough seats available');
};

exports.book = async (userId, eventId, tickets) => {
  if (!Number.isInteger(tickets) || tickets < 1) {
    throw new AppError(400, 'Tickets must be a whole number of at least 1');
  }
  // check and decrement in one step, so parallel requests cannot oversell
  const event = await Event.findOneAndUpdate(
    { _id: eventId, dateTime: { $gt: new Date() }, availableSeats: { $gte: tickets } },
    { $inc: { availableSeats: -tickets } },
    { returnDocument: 'after' },
  );
  if (!event) throw await explainRefusal(eventId);

  try {
    return await Booking.create({
      user: userId, event: event._id, tickets, totalPrice: event.price * tickets,
    });
  } catch (error) {
    await Event.updateOne({ _id: eventId }, { $inc: { availableSeats: tickets } });
    throw error;
  }
};

exports.listMine = (userId) =>
  Booking.find({ user: userId }).populate('event').sort('-createdAt');

exports.cancel = async (userId, bookingId) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new AppError(404, 'Booking not found');
  if (!booking.user.equals(userId)) throw new AppError(403, 'This is not your booking');

  const event = await Event.findById(booking.event);
  if (!event || hasStarted(event)) throw new AppError(400, 'This booking can no longer be cancelled');

  // only one request can move a booking out of "confirmed"
  const cancelled = await Booking.findOneAndUpdate(
    { _id: bookingId, status: 'confirmed' },
    { status: 'cancelled' },
    { returnDocument: 'after' },
  );
  if (!cancelled) throw new AppError(409, 'Booking is already cancelled');

  await Event.updateOne({ _id: event._id }, { $inc: { availableSeats: cancelled.tickets } });
  return cancelled;
};