const mongoose = require('mongoose');

const collegeSchema = mongoose.Schema({
    name: { type: String, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    city: { type: String, required: true },
    location: {
        address: { type: String },
        lat: { type: Number },
        lng: { type: Number },
    },
    courses: [{ type: String }],
    feesRange: { type: String },
    description: { type: String },
    images: [{ type: String }], // URLs
    rating: { type: Number, default: 0 },
}, { timestamps: true });

const College = mongoose.model('College', collegeSchema);
module.exports = College;
