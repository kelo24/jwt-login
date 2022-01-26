// personal libs
const conn = require('../services/database/db');
const config = require('../config');

// helpers
const jwtHelpers = require('../helpers/jsonwebtoken.helper')

// middleware to export
const isAuthenticated = async (req, res, next) => {
    if (req.cookies.jwt) {
        try {
            const token = req.cookies.jwt;
            const content = await jwtHelpers.verifyToken(token, config.JWT_SECRET);

            if (!content) {
                console.log('userId field is empty or doesn\'t exists: ' + content)

                return res.send('Has been an error. Try again later.')
            }

            conn.query('SELECT user_id FROM USER WHERE user_id = ?', [content], (err, result) => {
                if (err) {
                    console.log(err)
                    return res.send('Has been an error on the server. Try again later. path=\'isAuthenticated.if.try.conn.if{err}\'')
                }

                if (!result) {
                    console.log('result from conn.query doesn\'t exists or is empty: ' + result);
                    return res.send('Has been an error. Try again later. path=\'isAuthenticated.if.try.if{!result}\'')
                }

                console.log('This user is authenticated.')

                if (req.path !== '/dash') {
                    return res.redirect('dash')
                }
                next()
            })

        } catch (e) {
            console.log(e);

            return res.send('Has been an error on the server. Try again later. path=\'isAuthenticated.if.catch{e}\'')
        }
    } else {
        if (req.path == '/dash') {

            return res.redirect('signin')
        }

        next()
    }
}

module.exports = isAuthenticated