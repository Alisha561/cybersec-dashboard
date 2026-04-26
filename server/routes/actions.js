const express = require('express');
const router = express.Router();
const actionsController = require('../controllers/actionsController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);
router.get('/', actionsController.getAllActions);

module.exports = router;