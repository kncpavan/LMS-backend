const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// @desc    Enroll in a course
// @route   POST /api/enroll/:courseId
// @access  Private
const enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.params;

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({
            studentId: req.user._id,
            courseId,
        });

        if (existingEnrollment) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }

        const enrollment = await Enrollment.create({
            studentId: req.user._id,
            courseId,
        });

        res.status(201).json(enrollment);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get enrolled courses for user
// @route   GET /api/enroll
// @access  Private
const getMyEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ studentId: req.user._id })
            .populate({
                path: 'courseId',
                select: 'title thumbnail instructorId',
                populate: {
                    path: 'instructorId',
                    select: 'name',
                },
            });

        res.json(enrollments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    enrollCourse,
    getMyEnrollments,
};
