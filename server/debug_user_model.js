const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
    console.log(`Connected to ${process.env.MONGO_URI}`);
    try {
        await User.deleteMany({ email: 'test_debug@example.com' });

        console.log('Creating user with password "123456"');
        const user = await User.create({
            name: 'Test Debug',
            email: 'test_debug@example.com',
            password: '123456'
        });

        console.log('User created ID:', user._id);
        console.log('Stored Password Hash:', user.password);

        const isMatch = await bcrypt.compare('123456', user.password);
        console.log('Check "123456" matches:', isMatch);

        const isMatchWrong = await bcrypt.compare('123', user.password);
        console.log('Check "123" matches:', isMatchWrong);

    } catch (e) {
        console.error(e);
    }
    process.exit();
});
