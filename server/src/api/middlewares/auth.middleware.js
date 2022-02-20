// personal libs
const conn = require('../services/database/db');
const config = require('../../config/config');

// helpers
const jwtHelpers = require('../helpers/jsonwebtoken.helper');

// isAuthenticated
exports.isAuthenticated = async (req, res, next) => {
    if (req.cookies.auth_o && req.cookies.auth_e && req.cookies.logged) {
        try {
            const authorizationToken = req.cookies.auth_o;
            const userPrefix = await jwtHelpers.verifyToken(authorizationToken, config.JWT_SECRET);

            const authenticationToken = req.cookies.auth_e;
            const userInfo = await jwtHelpers.verifyToken(authenticationToken, config.JWT_SECRET);

            const loginConfirmation = req.cookies.logged;

            if (loginConfirmation == false) {

                console.log('False authorization cookie modified: ' + loginConfirmation);

                // return res.send('The authorization cookie has been modified, please don\'t, manipulate it')
                // return res.redirect('logout')
                return res.send({
                    message: 'Redirect to logout.'
                });
            }
            // false authorization cookie is true

            if (!userPrefix || userPrefix !== 'U-') {
                console.log('Is not a user: ' + userPrefix);

                // return res.send('Has been an error. Try again later.')
                return res.send({
                    message: 'Is not a user. Redirect to login page.'
                });
            }
            // contentAuthorizationToken (userPrefix) exists

            if (!userInfo) {
                console.log('user field is empty: ' + userInfo);

                // return res.send('Has been an error. Try again later.');
                return res.send({
                    message: 'user field is empty. Redirect to login page.'
                });
            }
            // contentAuthenticationToken (user) exists

            conn.query('SELECT username FROM USERS WHERE username = ?', [userInfo.username], (err, result) => {
                if (err) {
                    console.log(err);
                    // return res.send('Has been an error on the server. Try again later. path=\'isAuthenticated.if.try.conn.if{err}\'')
                    res.send({
                        err: err
                    });
                }
                // no server's mistakes

                if (!result) {
                    console.log('result from conn.query doesn\'t exists or is empty: ' + result);
                    // return res.send('Has been an error. Try again later. path=\'isAuthenticated.if.try.if{!result}\'')
                    return res.send({
                        message: 'user doesn\'t exists'
                    });
                }
                // result exists

                console.log('This user is authenticated.')

                /* if (req.path !== '/dash') {
                    return res.redirect('dash')
                } */
                next()
            })

        } catch (e) {
            console.log(e);

            return res.send('Has been an error on the server. Try again later. path=\'isAuthenticated.if.catch{e}\'')
        }
    } else {
        this.verifyIntegrityCookiesAuth(req.cookies);
    }
}

// isNotAuthenticated
exports.isNotAuthenticated = async (req, res, next) => {
    if (!req.cookies.auth_e && !req.cookies.auth_o && !req.cookies.logged) {
        next()
    } else {
        this.verifyIntegrityCookiesAuth(req, res, req.cookies);
    }
}

// verifyIntegrityCookiesAuth - helper for auth middlewares
exports.verifyIntegrityCookiesAuth = async (req, res, cookies) => {
    
    let cookiesCount = 0;
    const exists = (cookie) => {
        if (cookie) {
            return cookiesCount = cookiesCount + 1
        }
        return cookiesCount = cookiesCount
    };

    exists(cookies.auth_e);
    exists(cookies.auth_o);
    exists(cookies.logged);

    if (cookiesCount == 0) return res.send({ message: 'redirect to login page' }); // assuming it come from isAuthenticated
    if (cookiesCount == 1 || cookiesCount == 2) return res.send({ message: 'redirect to logout.' });
    if (cookiesCount == 3) return res.send({ message: 'redirect to dash' }); // assuming it come from isNotAuthenticated
}