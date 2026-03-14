const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema(
    {
        sectionTitle: {
            type: String,
            required: [true, 'Please add a section title'],
            trim: true,
        },
        courseId: {
            type: mongoose.Schema.ObjectId,
            ref: 'Course',
            required: true,
        },
        lectures: [
            {
                type: mongoose.Schema.ObjectId,
                ref: 'Lecture',
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Section', sectionSchema);
