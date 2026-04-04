const { body } = require("express-validator");

exports.createRecordValidator = [
  body("amount")
    .notEmpty()
    .withMessage("Amount is required")
    .isFloat({ gt: 0 })
    .withMessage("Amount must be greater than 0"),

  body("type")
    .notEmpty()
    .withMessage("Type is required")
    .isIn(["income", "expense"])
    .withMessage("Type must be income or expense"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),

  body("record_date")
    .notEmpty()
    .withMessage("Record date is required")
    .isDate()
    .withMessage("Invalid date format")
];

exports.updateRecordValidator = [
  body("amount")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Amount must be greater than 0"),

  body("type")
    .optional()
    .isIn(["income", "expense"])
    .withMessage("Type must be income or expense"),

  body("category")
    .optional()
    .notEmpty()
    .withMessage("Category cannot be empty"),

  body("record_date")
    .optional()
    .isDate()
    .withMessage("Invalid date format")
];