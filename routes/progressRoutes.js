const express = require('express');
const router = express.Router();
const {
    getCourseProgress,
    markLectureComplete,
} = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:courseId').get(protect, getCourseProgress);

router.route('/:courseId/lecture/:lectureId').post(protect, markLectureComplete);

module.exports = router;
