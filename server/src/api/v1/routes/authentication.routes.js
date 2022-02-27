const { Router } = require('express');
// const path = require('path');

const router = Router();

// middlewares
const { isAuthenticated, isNotAuthenticated } = require('../middlewares/auth.middleware');

// controllers
const authController = require('../controllers/auth.controller');

// GET
router.get('/register', isNotAuthenticated, (req, res) => {

    res.send({
        method: 'GET',
        route: '/register',
        message: 'Render register.'
    });
}); // register

router.get('/login', isNotAuthenticated, (req, res) => {

    res.send({
        method: 'GET',
        route: '/login',
        message: 'Render login.'
    });
}); // login

router.get('/dashboard', isAuthenticated, (req, res) => {

    res.send({
        method: 'GET',
        route: '/dashboard',
        message: 'Render dash.'
    })
}); // dashboard

router.get('/logout', authController.logout); // logout

// POST
router.post('/register', authController.register); // register

router.post('/login', authController.login); // login

module.exports = router