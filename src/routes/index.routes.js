const { Router } = require('express');
const path = require('path');

const router = Router();

// INDEX - main page
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/html/index.html'))
});

// AUTHENTICATION ROUTES 
router.use('/', require('../routes/Authentication.routes'));



module.exports = router