const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all routes after this middleware
router.use(authMiddleware.protect);

router.patch('/onboarding', userController.completeOnboarding);
router.get('/me', userController.getMe);

module.exports = router;
