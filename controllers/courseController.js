const Course = require('../models/Course');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = async (req, res) => {
    try {
        const keyword = req.query.keyword
            ? {
                title: {
                    $regex: req.query.keyword,
                    $options: 'i',
                },
            }
            : {};

        const courses = await Course.find({ ...keyword }).populate(
            'instructorId',
            'name email'
        );
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate('instructorId', 'name email')
            .populate({
                path: 'sections',
                populate: {
                    path: 'lectures',
                    model: 'Lecture',
                },
            });

        if (course) {
            res.json(course);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a course
// @route   POST /api/courses
// @access  Private/Instructor or Admin
const createCourse = async (req, res) => {
    try {
        const { title, description, category, price, thumbnail } = req.body;

        const course = new Course({
            title,
            description,
            category,
            price,
            thumbnail,
            instructorId: req.user._id,
        });

        const createdCourse = await course.save();
        res.status(201).json(createdCourse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private/Instructor or Admin
const updateCourse = async (req, res) => {
    try {
        const { title, description, category, price, thumbnail } = req.body;

        const course = await Course.findById(req.params.id);

        if (course) {
            // Check if user is the instructor who created the course or an admin
            if (
                course.instructorId.toString() !== req.user._id.toString() &&
                req.user.role !== 'admin'
            ) {
                return res
                    .status(403)
                    .json({ message: 'Not authorized to update this course' });
            }

            course.title = title || course.title;
            course.description = description || course.description;
            course.category = category || course.category;
            course.price = price || course.price;
            course.thumbnail = thumbnail || course.thumbnail;

            const updatedCourse = await course.save();
            res.json(updatedCourse);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private/Instructor or Admin
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (course) {
            if (
                course.instructorId.toString() !== req.user._id.toString() &&
                req.user.role !== 'admin'
            ) {
                return res
                    .status(403)
                    .json({ message: 'Not authorized to delete this course' });
            }

            await Course.deleteOne({ _id: course._id });
            // TODO: Cascade delete sections and lectures associated with this course
            res.json({ message: 'Course removed' });
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
};
