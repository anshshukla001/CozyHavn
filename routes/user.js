const express = require('express');
const router = express.Router();
const passport = require('passport');
const { saveRegisterUrl, isLoggedIn } = require('../middlewares.js');
const userController = require('../controllers/user.js');

router.route('/signup')
    .get(userController.renderSignup)
    .post(userController.signup);

router.route('/login')
    .get(userController.renderLogin)
    .post(saveRegisterUrl,
        passport.authenticate("local", {
            failureRedirect: '/login',
            failureFlash: true
        }),
        userController.login);

router.get('/logout', userController.logout);

// Profile Route
router.get('/user/profile', isLoggedIn, userController.renderProfile);

module.exports = router;