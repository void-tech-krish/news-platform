const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/users', authController.getUsers);
router.post('/validate', authController.validateToken);
router.delete('/:id', authController.deleteUser);

module.exports = router;
