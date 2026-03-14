const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
        courseId: {
            type: mongoose.Schema.ObjectId,
            ref: 'Course',
            required: true,
        },
        completedLectures: [
            {
                type: mongoose.Schema.ObjectId,
                ref: 'Lecture',
            },
        ],
        lastWatchedLecture: {
            type: mongoose.Schema.ObjectId,
            ref: 'Lecture',
        },
    },
    {
        timestamps: true,
    }
);

// One progress tracker per user-course pair
progressSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
