const express = require('express'); // express
const cookieParser = require('cookie-parser'); // cookie-parser
// const path = require('path'); // path
const morgan = require('morgan'); // morgan
const cors = require('cors'); // cors

const config = require('./env'); // environment variables
const app = express(); // app listen

// settings
app.set('port', config.SERVER_PORT || 8081); // port
app.set('json spaces', 2); // json spaces

// middlewares
app.use(express.urlencoded({ extended: true })); //body-parser in express
app.use(express.json()); // json
app.use(cookieParser()); // cookie-parser
app.use(morgan('dev')); // morgan
app.use(cors({
    origin: ['http://localhost:8080', 'http://localhost'],
    methods: ['GET', 'POST'],
    credentials: true,
    optionsSuccessStatus: 200
})); // cors for React

// routes
app.use(config.SERVER_URL, require('../api/routes/index.routes')); // routes

// static files
// app.use(config.SERVER_URL + '/view-files', express.static(path.join(__dirname, 'public'))); // public

module.exports = app