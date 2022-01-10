const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');

const conn = require('../database/db');
const config = require('../config');

exports.signup = async (req, res) => {
    try {
        const { name, username, email, password } = req.body;
        
        const hashPass = await bcryptjs.hash(password, 10);

        if (req.body) {
            await conn.query('INSERT INTO USER SET ?', { name, username, email, password: hashPass }, (err, result) => {
                if (err) {
                    console.log(err)
                    return res.send(err)
                } else {
                    console.log(result)
                    if (result.insertId == 0 && result.warningStatus == 0 && result.insertId == 0) {
                        res.redirect('signin')
                    }
                }
            })
        } else {
            res.send('Has been an error, try again later.')
        }
        

    } catch (e) {
        return console.log(e)
    }
}

exports.signin = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (username && password) {
            conn.query('SELECT * FROM USER WHERE username = ?', [username], async (err, result) => {
                if (err || result.length == 0 || !(bcryptjs.compare(password, result[0].password))) {
                    res.redirect('signin')
                } else {
                    const user_id = result[0].user_id;
                    // const userIdHash = await bcryptjs.hash(user_id, 10);

                    const token = jwt.sign({content: user_id}, config.JWT_SECRET, {
                        expiresIn: config.JWT_TIME_EXPIRES
                    });
                    const cookieOptionsJWT = {
                        expires: new Date(Date.now() + config.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000),
                        httpOnly: true
                    };

                    /* const user = {
                        name: result[0].name,
                        username: result[0].username,
                        email: result[0].email
                    }; */

                    console.log(token)

                    // return token
                    res.cookie('jwt', token, cookieOptionsJWT);
                    res.redirect('dash')
                }
            });
            
        } else {
            return res.redirect('signin')
        }
    } catch (e) {
        console.log(e)
        return res.send('Has been an error, try again later.')
    }
}

exports.isAuthenticated = async (req, res, next) => {
    if (req.cookies.jwt) {
        try {
            const token = req.cookies.jwt;
            const { content } = jwt.verify(token, config.JWT_SECRET);

            conn.query('SELECT user_id FROM USER WHERE user_id = ?', [content], (err, result) => {
                if (err || result.length == 0 || !result) {
                    return res.send('Has occurred an error with auth. You will be redirected to main page.').redirect('/index/club');

                } else {
                    console.log('This user is authenticated.')
                    if (req.path !== '/dash') {
                        res.redirect('dash')
                    } else {
                        next()
                    }
                }
            })

        } catch (e) {
            console.log(e);
            return res.send('Has occurred an error.').redirect('/index/club');
        }
    } else {
        if (req.path == '/dash') {
            return res.redirect('signin')
        } else {
            next()
        }
    }
}

exports.logout = async(req, res) => {
    if (req.cookies.jwt) {
        res.clearCookie('jwt');
        return res.redirect('/index/club')
    } else {
        return res.redirect('signin')
    }
    // res.clearCookie('user');
}