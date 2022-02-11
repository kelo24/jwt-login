const express = require('express'); // express
const cookieParser = require('cookie-parser'); // cookie-parser
const path = require('path'); // path
const morgan = require('morgan'); // morgan

const config = require('./config'); // environment variables
const app = express(); // app listen

// settings
app.set('port', config.SERVER_PORT || 8080); // port
app.set('json spaces', 2)

// middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // json
app.use(cookieParser()); // cookie-parser
app.use(morgan('dev')); // morgan

// routes
app.use(config.SERVER_URL, require('./routes/index.routes')); // routes

// static files
app.use(config.SERVER_URL + '/view-files', express.static(path.join(__dirname, 'public'))); // public

module.exports = app