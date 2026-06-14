const User = require('../models/User');
const jwtService = require('./jwtService');

const register = async (userData) => {
    const existingUser = await User.findOne({ email: userData.email });
    
    if (existingUser) {
        return { message: "Email already exists" };
    }
    
    const newUser = new User(userData);
    return await newUser.save();
};

const login = async (loginUser) => {
    const user = await User.findOne({ email: loginUser.email });
    
    if (user && user.password === loginUser.password) {
        const token = jwtService.generateJWT(user.username, user.role);
        
        return {
            message: "Login Successful",
            token: token,
            role: user.role
        };
    }
    
    return { message: "Invalid Email or Password" };
};

const getUsers = async () => {
    return await User.find({});
};

const deleteUser = async (id) => {
    try {
        const user = await User.findById(id);
        if (user) {
            await User.findByIdAndDelete(id);
            return { message: "User deleted successfully" };
        } else {
            return { message: "User not found" };
        }
    } catch (error) {
        // Handle invalid ObjectId cases gracefully
        return { message: "User not found" };
    }
};

module.exports = {
    register,
    login,
    getUsers,
    deleteUser
};
