const { Router } = require('express');
// const path = require('path');

const router = Router();

// middlewares
const { isAuthenticated, isNotAuthenticated } = require('../middlewares/auth.middleware');

// controllers
const authController = require('../controllers/auth.controller');

// GET
router.get('/login', isNotAuthenticated, (req, res) => {

    // res.sendFile(path.join(__dirname, '../public/html/signin.html'));
    res.send({
        method: 'GET',
        route: '/login',
        message: 'Render login.'
    });
}); // login

router.get('/signup', isNotAuthenticated, (req, res) => {

    // res.sendFile(path.join(__dirname, '../public/html/signup.html'))
    res.send({
        method: 'GET',
        route: '/signup',
        message: 'Render signup.'
    });
}); // signup

router.get('/dash', isAuthenticated, (req, res) => {

    // res.sendFile(path.join(__dirname, '../public/html/dash.html'));
    res.send({
        method: 'GET',
        route: '/dash',
        message: 'Render dash.'
    })
}); // dashboard

router.get('/logout', authController.logout); // logout

// POST
router.post('/signup', authController.signup); // signup

router.post('/login', authController.login); // login

module.exports = router