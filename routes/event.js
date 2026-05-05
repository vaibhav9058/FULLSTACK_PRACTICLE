const express = require('express');
const Event = require('../models/event');

const router = express.Router();

function auth(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
}

router.get('/events', auth, async (req, res) => {
  const events = await Event.find().sort('eventDate');
  res.render('events/index', { events });
});

router.get('/event/new', auth, (req, res) => {
  res.render('events/new', { minDate: new Date().toISOString().slice(0, 10) });
});

router.post('/event', auth, async (req, res) => {
  const { eventName, location, eventDate, description, maxParticipants } = req.body;
  await Event.create({ eventName, location, eventDate, description, maxParticipants });
  res.redirect('/events');
});

router.get('/events/:id', auth, async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.redirect('/events');
  res.render('events/show', { event });
});

router.get('/events/:id/edit', auth, async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.redirect('/events');
  res.render('events/edit', { event, minDate: new Date().toISOString().slice(0, 10) });
});

router.put('/events/:id', auth, async (req, res) => {
  const { location, eventDate, description, maxParticipants } = req.body;
  await Event.findByIdAndUpdate(req.params.id, { location, eventDate, description, maxParticipants });
  res.redirect(`/events/${req.params.id}`);
});

router.delete('/events/:id', auth, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.redirect('/events');
});

module.exports = router;
