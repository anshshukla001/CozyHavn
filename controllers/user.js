const User = require('../models/user');
const Listing = require('../models/listing');

module.exports.renderSignup = (req, res) => {
    res.render('users/signup.ejs');
};

module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registerUser = await User.register(newUser, password);

        req.login(registerUser, (err) => {
            if (err) { return next(err); }
            req.flash("success", "Welcome to CozyHavn");
            res.redirect('/listings');
        });

    } catch (e) {
        req.flash("error", e.message);
        res.redirect('/signup');
    }
};

module.exports.renderLogin = (req, res) => {
    res.render('users/login.ejs');
};

module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to CozyHavn!")
    const registerUrl = res.locals.registerUrl || "/listings";
    res.redirect(registerUrl);
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) { return next(err); }
        req.flash("success", "You have successfully Logout!");
        res.redirect('/listings');
    });
};

module.exports.renderProfile = async (req, res) => {
    const myListings = await Listing.find({ owner: req.user._id });
    res.render('users/profile.ejs', { user: req.user, myListings });
};