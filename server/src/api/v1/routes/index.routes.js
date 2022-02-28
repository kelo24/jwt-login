const { Router } = require('express');
// const path = require('path');

const router = Router();

// INDEX - main page
router.get('/', (req, res) => {
    
    res.send({
        method: 'GET',
        route: '/api/v1',
        message: 'Welcome to main page.',
        response: 'OK.'
    });

});

// AUTHENTICATION ROUTES 
router.use('/', require('./authentication.routes'));



module.exports = router