const express = require('express');
const router = express.Router();
const alertsController = require('../controllers/alertsController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);
router.get('/', alertsController.getAllAlerts);

module.exports = router;