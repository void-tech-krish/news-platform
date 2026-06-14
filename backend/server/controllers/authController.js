const userService = require('../services/userService');
const jwtService = require('../services/jwtService');

const register = async (req, res) => {
    try {
        const result = await userService.register(req.body);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const result = await userService.login(req.body);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await userService.getUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const validateToken = async (req, res) => {
    try {
        let token = req.headers['authorization'];
        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }
        
        token = token.replace("Bearer ", "");
        const result = jwtService.validateJWT(token);
        res.json(result);
    } catch (error) {
        // Return 500 or just error message to match Java exactly if possible,
        // Java throws Exception which results in 500
        res.status(500).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const result = await userService.deleteUser(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

module.exports = {
    register,
    login,
    getUsers,
    validateToken,
    deleteUser
};
