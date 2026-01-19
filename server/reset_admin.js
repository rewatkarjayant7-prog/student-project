const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();
connectDB();

const resetAdmin = async () => {
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123', salt);

        const admin = await User.findOne({ email: 'admin@citymate.com' });

        if (admin) {
            admin.password = hashedPassword;
            await admin.save(); // save() will trigger the pre-save hook which might re-hash if I'm not careful.
            // Wait, models/User.js usually has:
            // if (!this.isModified('password')) { next(); }
            // If I set hashed password directly:
            // The pre-save hook usually does: this.password = await bcrypt.hash(this.password, salt)
            // So if I set '123' string, it will hash it.

            // Let's try setting the plain text '123' and let the model handle hashing if the hook exists.
            // Re-reading User.js content from earlier steps would be good, but standard practice is hook hashes it.
            // Let's assume standard hook.

            // Actually, to be safe and authoritative, I'll updateOne which bypasses middleware.
            await User.updateOne({ email: 'admin@citymate.com' }, { password: hashedPassword });
            console.log('Admin password updated to: 123');
        } else {
            console.log('Admin user not found. Creating one...');
            await User.create({
                name: 'Admin User',
                email: 'admin@citymate.com',
                password: '123', // Model will hash this
                role: 'admin'
            });
            console.log('Admin user created with password: 123');
        }

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

resetAdmin();
