// personal libs
const conn = require('../services/database/db');
const config = require('../config');

// helpers
const jwtHelpers = require('../helpers/jsonwebtoken.helper')

// middleware to export
const isAuthenticated = async (req, res, next) => {
    if (req.cookies.auth_o && req.cookies.auth_e && req.cookies.logged) {
        try {
            const authorizationToken = req.cookies.auth_o;
            const userPrefix = await jwtHelpers.verifyToken(authorizationToken, config.JWT_SECRET);

            const authenticationToken = req.cookies.auth_e;
            const userInfo = await jwtHelpers.verifyToken(authenticationToken, config.JWT_SECRET);

            const loginConfirmation = req.cookies.logged;
            loginConfirmation = await jwtHelpers.verifyToken(loginConfirmation, config.JWT_SECRET);

            if (loginConfirmation == false) {
                
                console.log('False authorization cookie modified: ' + loginConfirmation);

                // return res.send('The authorization cookie has been modified, please don\'t, manipulate it')
                return res.redirect('logout')
            }
            // false authorization cookie is true

            if (!userPrefix || userInfo) {
                console.log('Is not a user: ' + userPrefix)

                return res.send('Has been an error. Try again later.')
            }
            // contentAuthorizationToken (userPrefix) exists

            if (!userInfo) {
                console.log('user field is empty: ' + userInfo)

                return res.send('Has been an error. Try again later.')
            }
            // contentAuthenticationToken (user) exists

            conn.query('SELECT username FROM USER WHERE username = ?', [userInfo.username], (err, result) => {
                if (err) {
                    console.log(err)
                    return res.send('Has been an error on the server. Try again later. path=\'isAuthenticated.if.try.conn.if{err}\'')
                }
                // no server's mistakes

                if (!result) {
                    console.log('result from conn.query doesn\'t exists or is empty: ' + result);
                    return res.send('Has been an error. Try again later. path=\'isAuthenticated.if.try.if{!result}\'')
                }
                // result exists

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