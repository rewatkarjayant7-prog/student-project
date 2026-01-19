const mongoose = require('mongoose');

const accommodationSchema = mongoose.Schema({
    name: { type: String, required: true }, // e.g. "Sunshine PG"
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type: { type: String, enum: ['PG', 'Hostel', 'Flat', 'Hotel'], required: true },
    city: { type: String, required: true },
    location: {
        address: { type: String },
        lat: { type: Number },
        lng: { type: Number },
    },
    price: { type: Number, required: true },
    amenities: [{ type: String }], // Wifi, Founder, AC, etc.
    gender: { type: String, enum: ['Male', 'Female', 'Co-ed'], default: 'Co-ed' },
    images: [{ type: String }],
    contact: { type: String },
    isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

const Accommodation = mongoose.model('Accommodation', accommodationSchema);
module.exports = Accommodation;
