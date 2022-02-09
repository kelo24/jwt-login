// personal libs
const conn = require('../services/database/db');
const config = require('../config');

//helpers
const jwtHelpers = require('../helpers/jsonwebtoken.helper');
const bcryptHelpers = require('../helpers/bcryptjs.helper.js');
const dateHelpers = require('../helpers/date.helper');


exports.signup = async (req, res) => {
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
                    console.log(err)

                    return res.send('Has been an error. Try again later. path=\'authController.signup.if.try.conn.if{err}\'')
                }

                if (result.insertId !== 0 || result.warningStatus !== 0) {
                    console.log('user couldn\'t be created: ' + result)

                    return res.send('Has been an error. Try again later. path=\'authController.signup.if.try.conn.if(resultInsertId&&resultWarningStatus)\'')
                }
                
                console.log('User ' + user.username + ' created successfully.')
                return res.status(200)
            })
            
            res.send('User created successfully. Please go to signin page.')
            
        } catch (e) {
            console.log(e);

            return res.send('Has been an error. Try again later. path=\'authController.signup.if.catch{e}\'')
        }
    } else {
        console.log('req.body is empty or doesn\'t exists: ' + req.body)
        
        return res.send('Has been an error. Try again later. path=\'authController.signup.else{}\'')
    }
}

exports.signin = async (req, res) => {
    if (req.body) {
        try {
            const userRequested = {
                username: req.body.username,
                password: req.body.password
            }

            conn.query('SELECT * FROM USERS WHERE username = ?', [userRequested.username], async (err, result) => {
                
                result = result[0];
                
                if (err) {
                    console.log(err)
                    return res.send('Has been an error. Try again later. path=\'authController.signin.if.try.conn.if{err}\'')
                }
                // no server's mistakes

                if (!result) {
                    console.log('result doesn\'t exists or is empty: ' + result)
                    
                    return res.send('Has been an error. Try again later.')
                }
                // result exists
                
                if (await bcryptHelpers.notSame(userRequested.password, result.password)) {
                    console.log(`Passwords don\'t match: -string insert-: ${userRequested.password} and -password saved-: ${result.password}`)

                    return res.send('Incorrect password. Try again, back.')
                }
                // user logged
                
                // const userId = result.user_id;

                const user = {
                    username: result.username,
                    email: result.email
                };
                
                const userPrefix = result.user_id.substring(0, 2); // value = 'U-' for users
                
                const authorizationToken = await jwtHelpers.generateToken({
                    content: userPrefix
                }, config.JWT_SECRET, {
                    expiresIn: '7d'
                });

                const authenticationToken = await jwtHelpers.generateToken({
                    content: user
                }, config.JWT_SECRET, {
                    expiresIn: '7d'
                });

                // console.log(authorizationToken)

                const nDays = 7;
                const cookiesExpires = dateHelpers.newExpireDate(nDays);
                const cookiesOptions = {
                    expires: cookiesExpires,
                    httpOnly: true
                }

                res.cookie('auth_e', authenticationToken, {
                    expires: cookiesExpires,
                    httpOnly: false
                });
                res.cookie('auth_o', authorizationToken, cookiesOptions);
                res.cookie('logged', 'true', cookiesOptions) // false authorization cookie

                res.redirect('dash')
            });

        } catch (e) {
            console.log(e);
            return res.send('Has been an error. Try again later. path=\'authController.signin.if.catch{e}\'')
        }
    } else {
        console.log('req.body doesn\'t exists or is empty: ' + req.body)

        return res.send('Has been an error. Try again later. path=\'authController.signin.else{}\'')
    }
}

exports.logout = async(req, res) => {
    if (req.cookies.auth_o || req.cookies.auth_e || req.cookies.logged) {

        res.clearCookie('auth_o');
        res.clearCookie('auth_e');
        res.clearCookie('logged');
        
        return res.redirect('/index/club')
    }

    res.redirect('signin')
}

