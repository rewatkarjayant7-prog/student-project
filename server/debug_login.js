const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const checkUser = async () => {
    await connectDB();
    const email = 'admin@citymate.com';
    const user = await User.findOne({ email });

    if (!user) {
        console.log('User not found');
    } else {
        console.log('User found:', user.email);
        console.log('Stored Hash:', user.password);

        const isMatch = await bcrypt.compare('123456', user.password);
        console.log('CHECK_123456_MATCH:', isMatch);

        const isMatchOld = await bcrypt.compare('123', user.password);
        console.log('CHECK_123_MATCH:', isMatchOld);
    }
    process.exit();
};

checkUser();
