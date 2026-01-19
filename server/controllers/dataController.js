const College = require('../models/College');
const Accommodation = require('../models/Accommodation');
const Job = require('../models/Job');
const Coaching = require('../models/Coaching');
const City = require('../models/City');

// @desc    Get all colleges
// @route   GET /api/data/colleges
// @access  Public
const getColleges = async (req, res) => {
    try {
        const { city, course, owner } = req.query;
        let query = {};
        if (city) query.city = { $regex: city, $options: 'i' };

        if (course) {
            const courseMappings = {
                'Engineering': ['BE', 'BTech', 'MTech', 'Engineering', 'Diplom'],
                'Medical': ['MBBS', 'BDS', 'BAMS', 'Medical', 'Nursing'],
                'Arts': ['BA', 'MA', 'BFA', 'Arts', 'Humanities'],
                'Commerce': ['BCom', 'MCom', 'BBA', 'MBA', 'Commerce', 'Finance'],
                'Science': ['BSc', 'MSc', 'PhD', 'Science', 'Research'],
                'Law': ['LLB', 'LLM', 'Law'],
                'Management': ['BBA', 'MBA', 'Management']
            };

            // Check if the input course matches a category key (case-insensitive)
            const category = Object.keys(courseMappings).find(key =>
                key.toLowerCase() === course.toLowerCase()
            );

            if (category) {
                // If it matches a category, search for any of the mapped degrees OR the category name itself
                const searchTerms = [...courseMappings[category], course];
                query.courses = {
                    $in: searchTerms.map(term => new RegExp(term, 'i'))
                };
            } else {
                // formatting fallback
                query.courses = { $regex: course, $options: 'i' };
            }
        }

        if (owner) query.owner = owner;

        const colleges = await College.find(query);
        res.json(colleges);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all accommodations
// @route   GET /api/data/accommodations
// @access  Public
const getAccommodations = async (req, res) => {
    try {
        const { city, type, maxPrice, owner } = req.query;
        let query = {};
        if (city) query.city = { $regex: city, $options: 'i' };
        if (type) query.type = type;
        if (owner) query.owner = owner;
        if (maxPrice) query.price = { $lte: maxPrice };

        const accommodations = await Accommodation.find(query);
        res.json(accommodations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all jobs
// @route   GET /api/data/jobs
// @access  Public
const getJobs = async (req, res) => {
    try {
        const { city, type } = req.query;
        let query = {};
        if (city) query.city = { $regex: city, $options: 'i' };
        if (type) query.type = type;

        const jobs = await Job.find(query);
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all coaching centers
// @route   GET /api/data/coaching
// @access  Public
const getCoaching = async (req, res) => {
    try {
        const { city, course } = req.query;
        let query = {};
        if (city) query.city = { $regex: city, $options: 'i' };
        if (course) query.coursesOffered = { $regex: course, $options: 'i' };

        const coaching = await Coaching.find(query);
        res.json(coaching);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get cities
// @route   GET /api/data/cities
// @access  Public
const getCities = async (req, res) => {
    try {
        const cities = await City.find({});
        res.json(cities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new data item (Generic for simplicity in this POC, restricted to admin)
// @route   POST /api/data/:type
// @access  Private/Admin
// @desc    Add new data item
// @route   POST /api/data/:type
// @access  Private (Admin, College Owner, PG Owner)
const addData = async (req, res) => {
    const { type } = req.params;
    let Model;

    // Validate role for specific types
    if (type === 'colleges' && req.user.role !== 'admin' && req.user.role !== 'college_owner') {
        return res.status(403).json({ message: 'Not authorized to add colleges' });
    }
    if (type === 'accommodations' && req.user.role !== 'admin' && req.user.role !== 'pg_owner') {
        return res.status(403).json({ message: 'Not authorized to add accommodations' });
    }

    switch (type) {
        case 'colleges': Model = College; break;
        case 'accommodations': Model = Accommodation; break;
        case 'jobs': Model = Job; break;
        case 'coaching': Model = Coaching; break;
        case 'cities': Model = City; break;
        default: return res.status(400).json({ message: 'Invalid data type' });
    }

    try {
        const data = { ...req.body, owner: req.user._id };
        const newItem = await Model.create(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete data item
// @route   DELETE /api/data/:type/:id
// @access  Private (Admin, Owner)
const deleteData = async (req, res) => {
    const { type, id } = req.params;
    let Model;

    switch (type) {
        case 'colleges': Model = College; break;
        case 'accommodations': Model = Accommodation; break;
        case 'jobs': Model = Job; break;
        case 'coaching': Model = Coaching; break;
        case 'cities': Model = City; break;
        default: return res.status(400).json({ message: 'Invalid data type' });
    }

    try {
        const item = await Model.findById(id);
        if (item) {
            // Check ownership
            if (req.user.role !== 'admin' && item.owner && item.owner.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Not authorized to delete this item' });
            }

            await item.deleteOne();
            res.json({ message: 'Item removed' });
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update data item
// @route   PUT /api/data/:type/:id
// @access  Private (Admin, Owner)
const updateData = async (req, res) => {
    const { type, id } = req.params;
    let Model;

    switch (type) {
        case 'colleges': Model = College; break;
        case 'accommodations': Model = Accommodation; break;
        case 'jobs': Model = Job; break;
        case 'coaching': Model = Coaching; break;
        case 'cities': Model = City; break;
        default: return res.status(400).json({ message: 'Invalid data type' });
    }

    try {
        const item = await Model.findById(id);
        if (item) {
            // Check ownership
            if (req.user.role !== 'admin' && item.owner && item.owner.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Not authorized to update this item' });
            }

            const updatedItem = await Model.findByIdAndUpdate(id, req.body, { new: true });
            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getColleges,
    getAccommodations,
    getJobs,
    getCoaching,
    getCities,
    addData,
    deleteData,
    updateData
};
