const Section = require('../models/Section');
const Course = require('../models/Course');

// @desc    Create a section
// @route   POST /api/courses/:courseId/sections
// @access  Private/Instructor or Admin
const createSection = async (req, res) => {
    try {
        const { sectionTitle } = req.body;
        const { courseId } = req.params;

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        if (
            course.instructorId.toString() !== req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res
                .status(403)
                .json({ message: 'Not authorized to add sections to this course' });
        }

        const section = new Section({
            sectionTitle,
            courseId,
        });

        const createdSection = await section.save();

        // Add section reference to course
        course.sections.push(createdSection._id);
        await course.save();

        res.status(201).json(createdSection);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a section
// @route   DELETE /api/sections/:id
// @access  Private/Instructor or Admin
const deleteSection = async (req, res) => {
    try {
        const section = await Section.findById(req.params.id);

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
                .json({ message: 'Not authorized to delete this section' });
        }

        // Remove section reference from course
        course.sections = course.sections.filter(
            (secId) => secId.toString() !== section._id.toString()
        );
        await course.save();

        await Section.deleteOne({ _id: section._id });
        // TODO: Cascade delete lectures associated with this section

        res.json({ message: 'Section removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createSection,
    deleteSection,
};
