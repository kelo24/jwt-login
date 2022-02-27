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

                    console.log(err);

                    return res.send({
                        method: 'POST',
                        route: '/api/v1/register',
                        message: 'Has been an error.',
                        err: err
                    });
                }

                if (result.insertId !== 0 || result.warningStatus !== 0) {

                    console.log('user couldn\'t be created: ' + result);

                    return res.send({ message: 'user couldn\'t be created. try again' });
                }
                
                console.log('User ' + user.username + ' created successfully.');
                return res.status(200);
            })
            
            res.send({ message: 'User created successfully. Redirect to login page.' });
            
        } catch (e) {
            console.log(e);

            return res.send({ err: e });
        }
    } else {
        console.log('req.body is empty or doesn\'t exists: ' + req.body);
        
        return res.send({ message: 'req.body is empty or doesn\'t exists' });
    }
}

exports.login = async (req, res) => {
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
                    return res.send({ err: err });
                }
                // no server's mistakes

                if (!result) {
                    console.log('user doesn\'t exists: ' + result)
                    
                    return res.send({ message: 'user doesn\'t exists. try again' });
                }
                // result exists
                
                if (!(await bcryptHelpers.match(userRequested.password, result.password))) {
                    console.log(`Passwords don\'t match: -string insert-: ${userRequested.password} and -password saved-: ${result.password}`)

                    return res.send({ message: 'Incorrect password. Try again.' });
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
                }, env.JWT_SECRET, {
                    expiresIn: '7d'
                });

                const authenticationToken = await jwtHelpers.generateToken({
                    content: user
                }, env.JWT_SECRET, {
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

                // res.redirect('dash')
                res.send({ message: 'user logged. Redirect to dash.' });
            });

        } catch (e) {
            console.log(e);
            return res.send({ err: e });
        }
    } else {
        console.log('req.body doesn\'t exists or is empty: ' + req.body)

        return res.send({ message: 'req.body doesn\'t exists or is empty. Redirect to login page' });
    }
}

exports.logout = async(req, res) => {
    if (req.cookies.auth_o || req.cookies.auth_e || req.cookies.logged) {

        res.clearCookie('auth_o');
        res.clearCookie('auth_e');
        res.clearCookie('logged');
        
        // return res.redirect('/index/club')
        return res.send({message: 'user logged out. Redirect to index.'})
    }

    // res.redirect('login')
    res.send({message: 'Redirect to login page.'})
}

