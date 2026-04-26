const express = require('express');
const router = express.Router();
const threatsController = require('../controllers/threatsController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);
router.get('/', threatsController.getAllThreats);

module.exports = router;