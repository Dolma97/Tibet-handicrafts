//const {body} = require('express-validator');

const { body, query } = require("express-validator");

const validatorUser = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Email is invalid"),


  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 5 })
    .withMessage("Password must be at least 5 characters long")
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage("Password must contain at least one special character")
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/\d/)
    .withMessage("Password must contain at least one digit"),

  body("role")
    .optional()
    .isIn(["admin", "user", "guest"])
    .withMessage("Role must be admin, user or guest"),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be boolean"),
];

const validateGetUsers = [
   query("active")
    .optional()
    .isBoolean()
    .withMessage("Active must be a boolean"),

  query("role")
    .optional()
    .isIn(["admin", "user", "guest"])
    .withMessage("Role must be admin, user or guest"),
];

const validateUserUpdate = [
  body("name")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email").optional().isEmail().withMessage("Email is invalid"),

  
  body("role")
    .optional()
    .isIn(["admin", "user", "guest"])
    .withMessage("Role must be admin, user or guest"),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean"),
];

module.exports = {
  validatorUser,
  validateGetUsers,
  validateUserUpdate,
};
