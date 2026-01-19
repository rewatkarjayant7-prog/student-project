const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'user', 'admin', 'college_owner', 'pg_owner'], default: 'user' },
    profile: {
        // For Students
        coursePreference: { type: String },
        budget: { type: Number },
        preferredLocation: { type: String },
        needAccommodation: { type: Boolean, default: false },
        needCoaching: { type: Boolean, default: false },

        // For General Users
        hasJob: { type: Boolean },
        workplaceLocation: { type: String },
        jobTitle: { type: String }, // If searching for job
        skills: [{ type: String }],
    },
}, { timestamps: true });

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    console.log(`Hashing password for ${this.email}`);
    this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model('User', userSchema);
module.exports = User;
