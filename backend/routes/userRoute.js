const express = require('express')
const router = express.Router();
const {getAllUsers, getSingleUser, createUser,  loginUser,} = require("../controllers/userController")
const {validatorUser, validateGetUsers,validateUserUpdate} = require("../validators/userValidators")

router.get('/',validateGetUsers, getAllUsers);
router.get('/:id', getSingleUser)
router.post('/', validatorUser, createUser);
router.post('/login', loginUser)

module.exports = router;