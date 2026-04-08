const express = require('express')
const {protect, admin} = require('../middleware/auth.js')
const {getAllEvents,getEventById, createEvent, updateEvent, deleteEvent} = require('../controllers/eventController.js')

const router = express.Router()

// get all events
router.get('/', getAllEvents)

// get event ById
router.get('/:id', getEventById)

// create event(admin only)
router.post('/', protect, admin, createEvent)

// updateEvent
router.put('/:id', protect, admin, updateEvent)

// deletEvent
router.delete('/:id', protect, admin, deleteEvent)


module.exports = router