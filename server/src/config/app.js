const express = require('express');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const cors = require('cors');

const env = require('./env'); // environment variables
const app = express(); // init app

// settings
app.set('port', env.SERVER_PORT || 8081);
app.set('json spaces', 2);

// middlewares
app.use(express.urlencoded({ extended: true })); //body-parser in express
app.use(express.json());
app.use(cookieParser());
app.use(morgan(env.MORGAN_FORMAT));
app.use(cors({
    origin: ['http://localhost:8080', 'http://localhost'],
    methods: ['GET', 'POST'],
    credentials: true,
    optionsSuccessStatus: 200
})); // cors for React: Used to allow XML (or any format of request from other domains) requests. In this case, only for localhost or the same domain.

// v1.routes
app.use(`${env.SERVER_URL}/v1`, require('../api/v1/routes/index.routes'));

module.exports = app