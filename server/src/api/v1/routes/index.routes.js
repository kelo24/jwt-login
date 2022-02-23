const { Router } = require('express');
// const path = require('path');

const router = Router();

// INDEX - main page
router.get('/', (req, res) => {
    // res.sendFile(path.join(__dirname, '../public/html/index.html'));
    res.send({
        method: 'GET',
        route: '/',
        message: 'Render index.'
    });

}); // index.html will be replace by React

// AUTHENTICATION ROUTES 
router.use('/', require('./authentication.routes'));



module.exports = router