const mongoose = require('mongoose');

const lectureSchema = new mongoose.Schema(
    {
        lectureTitle: {
            type: String,
            required: [true, 'Please add a lecture title'],
            trim: true,
        },
        videoUrl: {
            type: String,
            required: [true, 'Please add a video URL'],
        },
        duration: {
            type: Number, // duration in seconds
            default: 0,
        },
        resources: [
            {
                title: String,
                url: String,
            },
        ],
        sectionId: {
            type: mongoose.Schema.ObjectId,
            ref: 'Section',
            required: true,
        },
        courseId: {
            type: mongoose.Schema.ObjectId,
            ref: 'Course',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Lecture', lectureSchema);
