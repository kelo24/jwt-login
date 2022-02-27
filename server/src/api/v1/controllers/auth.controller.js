// personal libs
const conn = require('../../../config/database/db');
const env = require('../../../config/env');

//helpers
const jwtHelpers = require('../helpers/jsonwebtoken.helper');
const bcryptHelpers = require('../helpers/bcryptjs.helper.js');
const dateHelpers = require('../helpers/date.helper');


exports.register = async (req, res) => {
    if (req.body) {
        try {
            const user = {
                name: req.body.name,
                username: req.body.username,
                email: req.body.email,
                password: req.body.password
            }

            const nSalts = 10;
            const passwordEncrypted = await bcryptHelpers.encrypt(user.password, nSalts);

            conn.query('INSERT INTO USERS SET ?', { name: user.name, username: user.username, email: user.email, password: passwordEncrypted }, (err, result) => {
                if (err) {

                    // console.log(err);

                    return res.send({
                        method: 'POST',
                        route: '/api/v1/register',
                        message: 'Has been an error with the database.',
                        response: err
                    });
                }
                // no database's mistakes

                if (result.insertId !== 0 || result.warningStatus !== 0) {

                    // console.log(result);
                    
                    return res.send({
                        method: 'POST',
                        route: '/api/v1/register',
                        message: 'user couldn\'t be inserted into the database',
                        response: result
                    });
                }
                // user created successfully

                return res.status(200);
            });
            
            res.send({
                method: 'POST',
                route: '/api/v1/register',
                message: 'User created successfully. Redirect to login page.',
                response: 'OK.'
            });
            
        } catch (e) {

            // console.log(e);

            return res.send({
                method: 'POST',
                route: '/api/v1/register',
                message: 'Has been an error in register route.',
                response: e
            });
        }
    } else {
        
        // console.log(req.body);
        
        return res.send({
            method: 'POST',
            route: '/api/v1/register',
            message: 'Some field is empty.',
            response: req.body
        });
    }
}

exports.login = async (req, res) => {
    if (req.body) {
        try {
            const userRequested = {
                username: req.body.username,
                password: req.body.password
            }

            const result = conn.query('SELECT * FROM USERS WHERE username = ?', [userRequested.username], async (err, result) => {

                result = result[0];

                if (err) {

                    // console.log(err);
                    return res.send({
                        method: 'POST',
                        route: '/api/v1/login',
                        message: 'Has been an error with the database.',
                        response: err
                    });
                }
                // no database's mistakes
                if (!result) {

                    // console.log(result)
                    return res.send({
                        method: 'POST',
                        route: '/api/v1/login',
                        message: 'user doesn\'t exists',
                        response: result
                    });
                }
                // result (user) exists
                if (!(await bcryptHelpers.match(userRequested.password, result.password))) {

                    // console.log(userRequested.password + '!==' + result.password);
                    return res.send({
                        method: 'POST',
                        route: '/api/v1/login',
                        message: 'Incorrect password.',
                        response: userRequested.password
                    });
                }
                // user logged
                
                const userPrefix = result.user_id.substring(0, 2);
                const user = {
                    username: result.username,
                    email: result.email
                };
    
                
                const authorizationToken = await jwtHelpers.generateToken({
                    content: userPrefix
                }, env.JWT_SECRET, {
                    expiresIn: '7d'
                });
    
                const authenticationToken = await jwtHelpers.generateToken({
                    content: user
                }, env.JWT_SECRET, {
                    expiresIn: '7d'
                });
    
    
                const nDays = 7;
                const cookiesExpires = dateHelpers.newExpireDate(nDays);
                const cookiesOptions = {
                    expires: cookiesExpires,
                    httpOnly: true
                };
    
                res.cookie('auth_e', authenticationToken, {
                    expires: cookiesExpires,
                    httpOnly: false
                });
                res.cookie('auth_o', authorizationToken, cookiesOptions);
                res.cookie('logged', 'true', cookiesOptions); // false authorization cookie
    
    
                res.status(200).send({
                    method: 'POST',
                    route: '/api/v1/login',
                    message: 'user logged successfully. Redirect to dashboard.',
                    response: 'OK.'
                });
            });

        } catch (e) {

            console.log(e);
            
            return res.send({
                method: 'POST',
                route: '/api/v1/login',
                message: 'Has been an error in login route.',
                response: e
            });
        }
    } else {

        // console.log(req.body);

        return res.send({
            method: 'POST',
            route:'/api/v1/login',
            message: 'Incorrect data or user doesn\'t exists.',
            response: req.body
        });
    }
}

exports.logout = async(req, res) => {
    if (req.cookies.auth_o || req.cookies.auth_e || req.cookies.logged) {

        res.clearCookie('auth_o');
        res.clearCookie('auth_e');
        res.clearCookie('logged');
        
        return res.status(200).send({
            method: 'GET',
            route: '/api/v1/logout',
            message: 'user logged out.',
            response: 'OK.'
        });
    }

    res.send({
        method: 'GET',
        route: '/api/v1/logout',
        message: 'This user isn\'t logged in.',
        response: ''
    });
}

