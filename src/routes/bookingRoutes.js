const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.post('/', bookingController.createBooking);
router.get('/schedule', bookingController.getSchedule);
router.get('/check', bookingController.checkBooking);
router.get('/user/:userId', bookingController.getUserHistory);

module.exports = router;