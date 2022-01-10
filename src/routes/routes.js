const { Router } = require('express');
const path = require('path');
const app = require('../app');

const router = Router();

const auth = require('../controllers/auth.controller');

//ROUTES GET
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'))
});

router.get('/signin', auth.isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, '../public/signin.html'))
})

router.get('/signup', auth.isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, '../public/signup.html'))
})

router.get('/dash', auth.isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, '../public/dash.html'))
})

router.get('/logout', auth.logout);

//ROUTES POST
router.post('/signup', auth.signup);

router.post('/signin', auth.signin);

module.exports = router