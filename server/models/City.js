const mongoose = require('mongoose');

const citySchema = mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    state: { type: String },
    images: [{ type: String }],
    popularAreas: [{
        name: { type: String },
        description: { type: String },
        avgRent: { type: Number }
    }],
}, { timestamps: true });

const City = mongoose.model('City', citySchema);
module.exports = City;
