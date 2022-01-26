const jwt = require('jsonwebtoken')

// verify token
exports.verifyToken = async (token, secret) => {
    const payload = jwt.verify(token, secret);
    const content = payload.content;
    
    return content
}

// generate token signed
exports.generateToken = async (payload, secret, options) => {
    const token = jwt.sign(payload, secret, options);

    return token
}