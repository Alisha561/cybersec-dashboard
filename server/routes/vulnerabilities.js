const express = require('express');
const router = express.Router();
const vulnerabilitiesController = require('../controllers/vulnerabilitiesController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);
router.get('/', vulnerabilitiesController.getAllVulnerabilities);

module.exports = router;