// personal libs
const conn = require('../../../config/database/db');
const env = require('../../../config/env');

// helpers
const jwtHelpers = require('../helpers/jsonwebtoken.helper');

// isAuthenticated
exports.isAuthenticated = async (req, res, next) => {
    if (req.cookies.auth_o && req.cookies.auth_e && req.cookies.logged) {
        try {

            const authorizationToken = req.cookies.auth_o;
            const userPrefix = await jwtHelpers.verifyToken(authorizationToken, env.JWT_SECRET);

            const authenticationToken = req.cookies.auth_e;
            const userInfo = await jwtHelpers.verifyToken(authenticationToken, env.JWT_SECRET);

            const loginConfirmation = req.cookies.logged;

            if (loginConfirmation == false) {

                // console.log(loginConfirmation);

                return res.send({
                    method: 'ANYONE',
                    route: 'ANYONE',
                    message: 'loginConfirmation cookie has been modified. Redirect to logout.',
                    response: loginConfirmation
                });
            }
            // false authorization cookie is true

            if (!userPrefix || userPrefix !== 'U-') {

                // console.log(userPrefix);

                return res.send({
                    method: 'ANYONE',
                    route: 'ANYONE',
                    message: 'Is not a user. Redirect to logout.',
                    response: userPrefix
                });
            }
            // contentAuthorizationToken (userPrefix) exists

            if (!userInfo) {

                // console.log(userInfo);

                return res.send({
                    method: 'ANYONE',
                    route: 'ANYONE',
                    message: 'user field is empty. Redirect to logout.',
                    response: userInfo
                });
            }
            // contentAuthenticationToken (user) exists

            conn.query('SELECT username FROM USERS WHERE username = ?', [userInfo.username], (err, result) => {
                if (err) {

                    // console.log(err);
                    
                    res.send({
                        method: 'ANYONE',
                        route: 'ANYONE',
                        message: 'Has been an error with the database.',
                        response: err
                    });
                }
                // no database's mistakes

                if (!result) {
                    
                    // console.log(result);
                    
                    return res.send({
                        method: 'ANYONE',
                        route: 'ANYONE',
                        message: 'user doesn\'t exists',
                        response: result
                    });
                }
                // result exists
                
                // This is user is authenticated

                return next()

            });

        } catch (e) {

            // console.log(e);

            return res.send({
                method: 'ANYONE',
                route: 'ANYONE',
                message: 'Has been an error in isAuthenticated middleware.',
                response: e
            });
        }
    } else {
        this.verifyIntegrityCookiesAuth(req, res, req.cookies);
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
        return cookiesCount
    };

    exists(cookies.auth_e);
    exists(cookies.auth_o);
    exists(cookies.logged);

    if (cookiesCount == 0) return res.send({
        method: 'ANYONE',
        route: 'ANYONE',
        message: 'Redirect to login.',
        response: ''

    }); // assuming it come from isAuthenticated
    if (cookiesCount == 1 || cookiesCount == 2) return res.send({
        method: 'ANYONE',
        route: 'ANYONE',
        message: 'Redirect to logout.',
        response: ''
    });
    if (cookiesCount == 3) return res.send({
        method: 'ANYONE',
        route: 'ANYONE',
        message: 'Redirect to dashboard.',
        response: ''
    }); // assuming it come from isNotAuthenticated
}