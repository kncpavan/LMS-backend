const express = require('express');
const router = express.Router();
const { deleteSection } = require('../controllers/sectionController');
const { createLecture } = require('../controllers/lectureController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/:id').delete(protect, authorize('instructor', 'admin'), deleteSection);

// Lecture routes mounted on section
router
    .route('/:sectionId/lectures')
    .post(protect, authorize('instructor', 'admin'), createLecture);

module.exports = router;
