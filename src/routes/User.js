const express = require('express');
const router = express.Router();
const userController = require('../controllers/User');
const User = require('../models/User');

router.post('/register', userController.register);
    console.log("user created from routes");

router.post('/login', userController.login);

router.get('/all', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
