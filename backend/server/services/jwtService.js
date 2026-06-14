const jwt = require('jsonwebtoken');
require('dotenv').config();

const key = process.env.JWT_SECRET || 'dfygfygvidkjvhruiyfervuoefviheruireghigh';

const generateJWT = (username, role) => {
    // Note: The Spring Boot code uses "un" for username in claims
    const payload = {
        un: username,
        role: role
    };

    // The Spring Boot code signs with standard HMAC SHA algorithm based on the key bytes.
    // In jsonwebtoken, passing the key string automatically handles this.
    // Expiration: 86400000 ms = 24 hours. jsonwebtoken takes seconds or standard formats. 
    // We will pass '24h'.
    return jwt.sign(payload, key, { expiresIn: '24h' });
};

const validateJWT = (token) => {
    try {
        const decoded = jwt.verify(token, key);
        return {
            username: decoded.un,
            role: decoded.role
        };
    } catch (err) {
        throw new Error('Invalid or expired token');
    }
};

module.exports = {
    generateJWT,
    validateJWT
};
