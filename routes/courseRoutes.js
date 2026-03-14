const express = require('express');
const router = express.Router();
const {
    getCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
} = require('../controllers/courseController');
const { createSection } = require('../controllers/sectionController');
const { protect, authorize } = require('../middleware/authMiddleware');

router
    .route('/')
    .get(getCourses)
    .post(protect, authorize('instructor', 'admin'), createCourse);

router
    .route('/:id')
    .get(getCourseById)
    .put(protect, authorize('instructor', 'admin'), updateCourse)
    .delete(protect, authorize('instructor', 'admin'), deleteCourse);

// Section routes mounted on course
router
    .route('/:courseId/sections')
    .post(protect, authorize('instructor', 'admin'), createSection);

module.exports = router;
