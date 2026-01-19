const express = require('express');
const router = express.Router();
const { loginUser, registerUser, getUserProfile, getUsers, deleteUser, getUserById, updateUser, createUser } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.get('/users', protect, admin, getUsers);
router.post('/users', protect, admin, createUser);
router.route('/users/:id')
    .delete(protect, admin, deleteUser)
    .get(protect, admin, getUserById)
    .put(protect, admin, updateUser);

module.exports = router;
