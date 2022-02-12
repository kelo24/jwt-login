const { Router } = require('express');
const path = require('path');

const router = Router();

// middlewares
const { isAuthenticated, isNotAuthenticated } = require('../middlewares/auth.middleware');

// controllers
const authController = require('../controllers/auth.controller');

// GET
router.get('/signin', isNotAuthenticated, (req, res) => {

    // res.sendFile(path.join(__dirname, '../public/html/signin.html'));
    res.send({
        method: 'GET',
        route: '/signin',
        message: 'Render signin.'
    });
}); // signin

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

router.post('/signin', authController.signin); // signin

module.exports = router