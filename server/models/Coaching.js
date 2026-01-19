const mongoose = require('mongoose');

const coachingSchema = mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    location: {
        address: { type: String },
        lat: { type: Number },
        lng: { type: Number },
    },
    coursesOffered: [{ type: String }], // IIT-JEE, NEET, UPSC, etc.
    fees: { type: String },
    contact: { type: String },
}, { timestamps: true });

const Coaching = mongoose.model('Coaching', coachingSchema);
module.exports = Coaching;
