const express = require('express');
const { check } = require('express-validator');
const { signup, login } = require('../controllers/auth.controller');
const { validateRequest } = require('../middleware/auth.middleware');

const router = express.Router();

// Signup Route
router.post(
    '/signup',
    [
        check('name', 'Name is required').not().isEmpty(),
        check('email', 'Please include a valid email').isEmail(),
        check('email', 'Email must be lowercase').isLowercase(),
        check(
            'password',
            'Please enter a password with 8 or more characters, 1 uppercase, 1 symbol'
        )
            .isLength({ min: 8 })
            .matches(/^(?=.*[A-Z])(?=.*[!@#$&*])/) // Regex to ensure 1 Uppercase and 1 Symbol
    ],
    validateRequest,
    signup
);

// Login Route
router.post(
    '/login',
    [
        check('email', 'Please include a valid email').isEmail(),
        check('password', 'Password is required').exists(),
    ],
    validateRequest,
    login
);

module.exports = router;
