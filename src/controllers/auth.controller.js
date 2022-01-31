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
            const {user} = {
                name: req.body.name,
                username: req.body.username,
                email: req.body.email,
                password: req.body.password
            }

            const nSalts = 10;
            const passwordEncrypted = await bcryptHelpers.encrypt(user.password, nSalts);

            conn.query('INSERT INTO USER SET ?', { name: user.name, username: user.username, email: user.email, password: passwordEncrypted }, (err, result) => {
                if (err) {
                    console.log(err)

                    return res.send('Has been an error. Try again later. path=\'authController.signup.if.try.conn.if{err}\'')
                }

                if (result.insertId !== 0 || result.warningStatus !== 0) {
                    console.log('user couldn\'t be created: ' + result)

                    return res.send('Has been an error. Try again later. path=\'\'')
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

            conn.query('SELECT * FROM USER WHERE username = ?', [userRequested.username], async (err, result) => {
                if (err) {
                    console.log(err)
                    return res.send('Has been an error. Try again later. path=\'authController.signin.if.try.conn.if{err}\'')
                }

                if (!result) {
                    console.log('result doesn\'t exists or is empty: result')
                    
                    return res.send('Has been an error. Try again later.')
                }

                result = result[0];

                if (await bcryptHelpers.notSame(userRequested.password, result.password)) {
                    console.log(`Passwords don\'t match: -string insert-: ${userRequested.password} and -password saved-: ${result.password}`)

                    return res.send('Incorrect password. Try again, back.')
                }

                const userId = result.user_id;

                const tokenTimeExpires = '7d';
                const token = await jwtHelpers.generateToken({
                    content: userId
                }, config.JWT_SECRET, {
                    expiresIn: tokenTimeExpires
                });

                console.log(token)

                const nDays = 10;
                const jwtCookieExpires = dateHelpers.newDate(nDays);
                const jwtCookieOptions = {
                    expires: jwtCookieExpires,
                    httpOnly: true
                }

                /* const user = {
                    username: result.username,
                    email: result.email
                }; */

                res.cookie('jwt', token, jwtCookieOptions);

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
    if (req.cookies.jwt) {

        res.clearCookie('jwt');
        
        return res.redirect('/index/club')
    }

    res.redirect('signin')
}