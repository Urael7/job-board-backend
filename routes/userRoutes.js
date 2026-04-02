const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser, getUserById } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/test', (req, res) => {
  res.status(200).json({ message: 'User routes are working' });
});

router.get('/', protect, authorizeRoles('admin'), getAllUsers);
router.get('/:id', protect, authorizeRoles('admin'), getUserById);
router.delete('/:id', protect, authorizeRoles('admin'), deleteUser);

module.exports = router;