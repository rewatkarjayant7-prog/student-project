const axios = require('axios');

const testSubmission = async () => {
    try {
        // First login to get a token (assuming we have a user)
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'admin@citymate.com',
            password: '123456'
        });
        const token = loginRes.data.token;
        console.log('Got token');

        const payload = {
            name: "Test PG",
            city: "Pune",
            location: { address: "Test Address" },
            images: [],
            type: "PG",
            price: 5000,
            amenities: ["Wifi"],
            gender: "Male"
        };

        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };

        console.log('Sending payload:', JSON.stringify(payload, null, 2));

        const res = await axios.post('http://localhost:5000/api/data/accommodations', payload, config);
        console.log('Success:', res.data);

    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
};

testSubmission();
