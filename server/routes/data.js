const express = require('express');
const router = express.Router();
const {
    getColleges,
    getAccommodations,
    getJobs,
    getCoaching,
    getCities,
    addData,
    deleteData,
    updateData
} = require('../controllers/dataController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/colleges', getColleges);
router.get('/accommodations', getAccommodations);
router.get('/jobs', getJobs);
router.get('/coaching', getCoaching);
router.get('/cities', getCities);

// Admin only routes for adding/managing data
router.post('/:type', protect, admin, addData);
router.delete('/:type/:id', protect, admin, deleteData);
router.put('/:type/:id', protect, admin, updateData);

// Recommendations endpoint (mock AI)
router.post('/recommendations', protect, async (req, res) => {
    // Logic to provide smart recommendations based on user profile
    // tailored to the specific request (e.g. "I need a flat near my workspace")
    const { type, preferences } = req.body;

    // This would ideally call an AI service or complex aggregation
    // For now, we reuse the basic search logic but framed as "Smart Results" specific to the user

    // Example response structure
    res.json({
        message: "AI Recommendations Generated",
        data: [] // Would be populated with filtered results
    });
});

module.exports = router;
