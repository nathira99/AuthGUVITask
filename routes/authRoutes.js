const express = require('express');
const { isAuthenticated } = require('../middlewares/authmiddleware');
const { registerUser, loginUser, getProfile } = require('../controllers/authController');
const authRouter = express.Router();

authRouter.post('/register', registerUser);
authRouter.post('/login', loginUser);
authRouter.get('/profile', isAuthenticated, getProfile);

module.exports = authRouter;