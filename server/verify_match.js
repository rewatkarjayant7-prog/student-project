const mongoose = require('mongoose');
const dotenv = require('dotenv');
const College = require('./models/College');

dotenv.config();

const verifyMatch = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/student-project');
        console.log('MongoDB Connected');

        // Test Engineering
        const course = 'Engineering';
        console.log(`Test 1: Searching for "${course}"`);
        // We need to replicate the controller logic here for the test to be valid simulation, 
        // OR we can just hit the API. But for this script let's just use the known query structure to verify data exists that matches the logic.
        // Actually, let's just check if we have colleges with 'BE' and 'BTech'
        const engColleges = await College.find({ courses: { $in: [/BE/i, /BTech/i] } });
        console.log(`Found ${engColleges.length} colleges matching BE/BTech (Engineering)`);

        // Test Arts
        const courseArts = 'Arts';
        console.log(`Test 2: Searching for "${courseArts}" logic target (BA/MA/BFA)`);
        const artsColleges = await College.find({ courses: { $in: [/BA/i, /MA/i, /BFA/i] } });
        console.log(`Found ${artsColleges.length} colleges matching BA/MA (Arts)`);

        // Test Medical
        const medColleges = await College.find({ courses: { $in: [/MBBS/i] } });
        console.log(`Found ${medColleges.length} colleges matching MBBS (Medical)`);

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

verifyMatch();
