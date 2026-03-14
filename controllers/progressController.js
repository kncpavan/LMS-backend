const Progress = require('../models/Progress');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const Lecture = require('../models/Lecture');

// @desc    Get progress for a course
// @route   GET /api/progress/:courseId
// @access  Private
const getCourseProgress = async (req, res) => {
    try {
        const { courseId } = req.params;

        const progress = await Progress.findOne({
            studentId: req.user._id,
            courseId,
        });

        if (!progress) {
            // Create an empty progress record if enrolled but none exists
            const isEnrolled = await Enrollment.findOne({
                studentId: req.user._id,
                courseId,
            });

            if (!isEnrolled) {
                return res
                    .status(403)
                    .json({ message: 'Not enrolled in this course' });
            }

            const newProgress = await Progress.create({
                studentId: req.user._id,
                courseId,
                completedLectures: [],
            });

            return res.json(newProgress);
        }

        res.json(progress);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark lecture as complete
// @route   POST /api/progress/:courseId/lecture/:lectureId
// @access  Private
const markLectureComplete = async (req, res) => {
    try {
        const { courseId, lectureId } = req.params;

        let progress = await Progress.findOne({
            studentId: req.user._id,
            courseId,
        });

        if (!progress) {
            // Create progress if it doesn't exist
            const isEnrolled = await Enrollment.findOne({
                studentId: req.user._id,
                courseId,
            });

            if (!isEnrolled) {
                return res
                    .status(403)
                    .json({ message: 'Not enrolled in this course' });
            }

            progress = await Progress.create({
                studentId: req.user._id,
                courseId,
                completedLectures: [lectureId],
                lastWatchedLecture: lectureId,
            });

            return res.json(progress);
        }

        // Add lecture to completed if not already there
        if (!progress.completedLectures.includes(lectureId)) {
            progress.completedLectures.push(lectureId);
        }

        progress.lastWatchedLecture = lectureId;
        await progress.save();

        res.json(progress);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCourseProgress,
    markLectureComplete,
};
