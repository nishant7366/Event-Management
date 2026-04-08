const express = require('express')
const{protect, admin} = require('../middleware/auth.js')
const { bookEvent, confirmBooking, getMyBookings, cancelBooking, sendBookingOTP } = require('../controllers/bookingController.js');


const router = express.Router();

router.post('/', protect, bookEvent);
router.post('/send-otp', protect, sendBookingOTP)
router.get('/my', protect, getMyBookings)
router.put('/:id/confirm', protect,admin, confirmBooking)
router.post('/:id', protect, cancelBooking)

module.exports = router;


