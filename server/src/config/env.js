require('dotenv').config({ path: '.env' })

const env = {
    // DATABASE
    DB_PORT: process.env.DB_PORT,
    DB_USER: process.env.DB_USER,
    DB_PASS: process.env.DB_PASS,
    DB_HOST: process.env.DB_HOST,
    DB_NAME: process.env.DB_NAME,
    
    // SERVER
    SERVER_PORT: process.env.SERVER_PORT,
    SERVER_URL: process.env.SERVER_URL,

    // JWT
    JWT_SECRET: process.env.JWT_SECRET,

    // MORGAN
    MORGAN_FORMAT: process.env.MORGAN_FORMAT
}

module.exports = env