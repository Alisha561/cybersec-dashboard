const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/eventsController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

router.get('/', eventsController.getAllEvents);
router.post('/', eventsController.createEvent);

module.exports = router;
