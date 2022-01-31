const { Router } = require('express');
const path = require('path');

const router = Router();

// MIDDLEWARES
const isAuthenticated = require('../middlewares/isAuthenticated');

// CONTROLLERS
const authController = require('../controllers/auth.controller');

// GET
router.get('/signin', isAuthenticated, (req, res) => {

    // aquí haré el traspaso para el formato de archivos a utilizar
    res.sendFile(path.join(__dirname, '../public/html/signin.html'))
}); //signin

router.get('/signup', isAuthenticated, (req, res) => {

    // aquí haré el traspaso para el formato de archivos a utilizar
    res.sendFile(path.join(__dirname, '../public/html/signup.html'))
}); //signup

router.get('/dash', isAuthenticated, (req, res) => {
    
    // aquí haré el traspaso para el formato de archivos a utilizar
    res.sendFile(path.join(__dirname, '../public/html/dash.html'))
}); //dashboard

router.get('/logout', authController.logout); //logout

// POST
router.post('/signup', authController.signup); //signup

router.post('/signin', authController.signin); //signin

module.exports = router