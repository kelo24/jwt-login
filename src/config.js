require('dotenv').config({ path: 'src/.env' })

const config = {
    //DATABASE
    DB_PORT: process.env.DB_PORT,
    DB_USER: process.env.DB_USER,
    DB_PASS: process.env.DB_PASS,
    DB_HOST: process.env.DB_HOST,
    DB_NAME: process.env.DB_NAME,
    
    //SERVER
    SERVER_PORT: process.env.SERVER_PORT,
    SERVER_URL: process.env.SERVER_URL,

    //JWT
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_TIME_EXPIRES: process.env.JWT_TIME_EXPIRES,
    JWT_COOKIE_EXPIRES: process.env.JWT_COOKIE_EXPIRES
}

module.exports = config