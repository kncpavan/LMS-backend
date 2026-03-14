const express = require('express');
const router = express.Router();
const { enrollCourse, getMyEnrollments } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

router
    .route('/')
    .get(protect, getMyEnrollments);

router
    .route('/:courseId')
    .post(protect, enrollCourse);

module.exports = router;
