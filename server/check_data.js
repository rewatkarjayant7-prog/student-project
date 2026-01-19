const mongoose = require('mongoose');
const dotenv = require('dotenv');
const College = require('./models/College');
const User = require('./models/User');

dotenv.config();

const checkData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/student-project'); // Adjust URI if needed
        console.log('MongoDB Connected');

        const collegeCount = await College.countDocuments();
        console.log(`Total Colleges: ${collegeCount}`);

        if (collegeCount > 0) {
            const colleges = await College.find({}).limit(5);
            console.log('Sample Colleges:', JSON.stringify(colleges, null, 2));
        }

        const users = await User.find({});
        console.log('Users:', JSON.stringify(users, null, 2));

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkData();
