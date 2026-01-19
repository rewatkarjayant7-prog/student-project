const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const College = require('./models/College');
const Accommodation = require('./models/Accommodation');
const Job = require('./models/Job');
const Coaching = require('./models/Coaching');
const City = require('./models/City');
const bcrypt = require('bcryptjs');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await College.deleteMany();
        await Accommodation.deleteMany();
        await Job.deleteMany();
        await Coaching.deleteMany();
        await City.deleteMany();

        // Users
        const users = [
            { name: 'Admin User', email: 'admin@citymate.com', password: '123456', role: 'admin' },
            { name: 'Student One', email: 'student@test.com', password: '123456', role: 'student', profile: { coursePreference: 'Engineering', budget: 10000, preferredLocation: 'Koramangala' } },
            { name: 'User One', email: 'user@test.com', password: '123456', role: 'user', profile: { hasJob: false, jobTitle: 'Software Engineer' } }
        ];

        for (const user of users) {
            console.log(`Creating user: ${user.email} with password ${user.password}`);
            await User.create(user);
        }

        // Cities Data
        const citiesData = [
            { name: 'Bengaluru', state: 'Karnataka', description: 'Silicon Valley of India', areas: [{ name: 'Koramangala', avgRent: 15000 }, { name: 'Indiranagar', avgRent: 20000 }, { name: 'Whitefield', avgRent: 18000 }, { name: 'HSR Layout', avgRent: 16000 }, { name: 'Jayanagar', avgRent: 14000 }] },
            { name: 'Pune', state: 'Maharashtra', description: 'Oxford of the East', areas: [{ name: 'Kothrud', avgRent: 12000 }, { name: 'Viman Nagar', avgRent: 15000 }, { name: 'Hinjewadi', avgRent: 14000 }, { name: 'Baner', avgRent: 13000 }, { name: 'Wakad', avgRent: 11000 }] },
            { name: 'Delhi', state: 'Delhi', description: 'Capital City', areas: [{ name: 'North Campus', avgRent: 12000 }, { name: 'South Delhi', avgRent: 22000 }, { name: 'Laxmi Nagar', avgRent: 10000 }, { name: 'Dwarka', avgRent: 15000 }, { name: 'Rohini', avgRent: 9000 }] },
            { name: 'Hyderabad', state: 'Telangana', description: 'City of Pearls', areas: [{ name: 'Gachibowli', avgRent: 16000 }, { name: 'Ameerpet', avgRent: 8000 }, { name: 'Banjara Hills', avgRent: 25000 }, { name: 'Madhapur', avgRent: 18000 }, { name: 'Kondapur', avgRent: 14000 }] },
            { name: 'Mumbai', state: 'Maharashtra', description: 'City of Dreams', areas: [{ name: 'Andheri', avgRent: 25000 }, { name: 'Bandra', avgRent: 35000 }, { name: 'Powai', avgRent: 28000 }, { name: 'Goregaon', avgRent: 20000 }, { name: 'Navi Mumbai', avgRent: 12000 }] },
            { name: 'Chennai', state: 'Tamil Nadu', description: 'Detroit of India', areas: [{ name: 'Adyar', avgRent: 15000 }, { name: 'Anna Nagar', avgRent: 18000 }, { name: 'OMR', avgRent: 12000 }, { name: 'Velachery', avgRent: 11000 }, { name: 'T Nagar', avgRent: 16000 }] }
        ];

        for (const city of citiesData) {
            await City.create({
                name: city.name,
                description: city.description,
                state: city.state,
                popularAreas: city.areas.map(a => ({ name: a.name, description: 'Popular residential area', avgRent: a.avgRent }))
            });

            // Generate Colleges (8 per city)
            const colleges = [
                { name: `Institute of Technology ${city.name}`, courses: ['BE', 'BTech', 'MTech'] },
                { name: `${city.name} University`, courses: ['BSc', 'MSc', 'PhD'] },
                { name: `National College ${city.name}`, courses: ['BA', 'MA', 'BCom'] },
                { name: `City Engineering College ${city.name}`, courses: ['BE CSE', 'BE ECE'] },
                { name: `Management Institute ${city.name}`, courses: ['MBA', 'BBA'] },
                { name: `School of Arts and Design ${city.name}`, courses: ['BA', 'BFA', 'Design'] },
                { name: `Medical College ${city.name}`, courses: ['MBBS', 'BDS'] },
                { name: `Science and Research Centre ${city.name}`, courses: ['BSc', 'MSc', 'Research'] }
            ];

            for (const col of colleges) {
                await College.create({
                    name: col.name,
                    city: city.name,
                    location: { address: `${city.areas[0].name}, ${city.name}`, lat: 12.9 + Math.random(), lng: 77.6 + Math.random() },
                    courses: col.courses,
                    feesRange: `${10 + Math.floor(Math.random() * 40)}k - ${1 + Math.floor(Math.random() * 5)}L`,
                    description: `Top institute in ${city.name} offering quality education.`
                });
            }

            // Generate Accommodations (10 per city) - PGs, Hostels, Flats, Hotels
            const types = ['PG', 'Hostel', 'Flat', 'Hotel'];
            for (let i = 0; i < 10; i++) {
                const type = types[Math.floor(Math.random() * types.length)];
                await Accommodation.create({
                    name: `${type === 'PG' ? 'Sunrise' : type === 'Hostel' ? 'Student' : 'Luxury'} ${type} ${i + 1}`,
                    type: type,
                    city: city.name,
                    location: { address: `${city.areas[i % city.areas.length].name}, ${city.name}`, lat: 12.9 + Math.random(), lng: 77.6 + Math.random() },
                    price: 5000 + Math.floor(Math.random() * 20000),
                    amenities: ['Wifi', 'Power Backup', type === 'PG' ? 'Food' : 'Parking'],
                    gender: i % 3 === 0 ? 'Female' : i % 3 === 1 ? 'Male' : 'Co-ed'
                });
            }

            // Generate Jobs (10 per city)
            const titles = ['Software Engineer', 'Data Analyst', 'Marketing Intern', 'Sales Executive', 'HR Associate', 'Content Writer'];
            const companies = ['TechCorp', 'BizSolutions', 'CreativeMinds', 'GlobalServices', 'StartUpHub'];
            for (let i = 0; i < 10; i++) {
                await Job.create({
                    title: titles[Math.floor(Math.random() * titles.length)],
                    company: companies[Math.floor(Math.random() * companies.length)],
                    city: city.name,
                    location: city.areas[i % city.areas.length].name,
                    salaryRange: `${15 + Math.floor(Math.random() * 35)}k - ${50 + Math.floor(Math.random() * 50)}k`,
                    description: `Exciting opportunity for ${titles[Math.floor(Math.random() * titles.length)]} in ${city.name}.`
                });
            }

            // Generate Coaching (3 per city)
            const coachingNames = ['Elite Academy', 'Toppers Institute', 'Career Launcher'];
            for (let i = 0; i < 3; i++) {
                await Coaching.create({
                    name: `${coachingNames[i]} - ${city.name}`,
                    city: city.name,
                    location: { address: `${city.areas[i].name}`, lat: 0, lng: 0 },
                    coursesOffered: ['JEE', 'NEET', 'UPSC', 'GATE'].slice(0, 2 + Math.floor(Math.random() * 2)),
                    fees: `${50 + Math.floor(Math.random() * 100)}k/year`
                });
            }
        }

        console.log('Data Imported - Full Dataset!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
