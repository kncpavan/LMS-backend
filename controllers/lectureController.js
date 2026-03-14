const Lecture = require('../models/Lecture');
const Section = require('../models/Section');
const Course = require('../models/Course');

// @desc    Create a lecture
// @route   POST /api/sections/:sectionId/lectures
// @access  Private/Instructor or Admin
const createLecture = async (req, res) => {
    try {
        const { lectureTitle, videoUrl, duration, resources } = req.body;
        const { sectionId } = req.params;

        const section = await Section.findById(sectionId);

        if (!section) {
            return res.status(404).json({ message: 'Section not found' });
        }

        const course = await Course.findById(section.courseId);

        if (
            course.instructorId.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res
                .status(403)
                .json({ message: 'Not authorized to add lectures to this section' });
        }

        const lecture = new Lecture({
            lectureTitle,
            videoUrl,
            duration,
            resources,
            sectionId,
            courseId: course._id,
        });

        const createdLecture = await lecture.save();

        // Add lecture reference to section
        section.lectures.push(createdLecture._id);
        await section.save();

        res.status(201).json(createdLecture);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a lecture
// @route   DELETE /api/lectures/:id
// @access  Private/Instructor or Admin
const deleteLecture = async (req, res) => {
    try {
        const lecture = await Lecture.findById(req.params.id);

        if (!lecture) {
            return res.status(404).json({ message: 'Lecture not found' });
        }

        const course = await Course.findById(lecture.courseId);

        if (
            course.instructorId.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res
                .status(403)
                .json({ message: 'Not authorized to delete this lecture' });
        }

        const section = await Section.findById(lecture.sectionId);
        if (section) {
            // Remove lecture reference from section
            section.lectures = section.lectures.filter(
                (lecId) => lecId.toString() !== lecture._id.toString()
            );
            await section.save();
        }

        await Lecture.deleteOne({ _id: lecture._id });

        res.json({ message: 'Lecture removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createLecture,
    deleteLecture,
};
