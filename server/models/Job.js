const mongoose = require('mongoose');

const jobSchema = mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    city: { type: String, required: true },
    location: { type: String }, // Address or Area
    salaryRange: { type: String },
    type: { type: String, enum: ['Full-time', 'Part-time', 'Internship'], default: 'Full-time' },
    description: { type: String },
    requirements: [{ type: String }],
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Admin or Employer
}, { timestamps: true });

const Job = mongoose.model('Job', jobSchema);
module.exports = Job;
