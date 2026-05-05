const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  eventName: { type: String, required: true, immutable: true },
  location: { type: String, required: true },
  eventDate: { type: Date, required: true },
  description: { type: String, required: true },
  maxParticipants: { type: Number, required: true, min: 1 },
});

module.exports = mongoose.model('Event', eventSchema);
