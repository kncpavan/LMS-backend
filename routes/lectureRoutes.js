const express = require('express');
const router = express.Router();
const { deleteLecture } = require('../controllers/lectureController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/:id').delete(protect, authorize('instructor', 'admin'), deleteLecture);

module.exports = router;
