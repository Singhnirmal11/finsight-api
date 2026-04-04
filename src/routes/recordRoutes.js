const express = require("express");
const router = express.Router();

const {
  createRecord,
  getAllRecords,
  getSingleRecord,
  updateRecord,
  deleteRecord
} = require("../controllers/recordController");

const validate = require("../middleware/validateMiddleware");
const {
  createRecordValidator,
  updateRecordValidator
} = require("../validators/recordValidator");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  createRecordValidator,
  validate,
  createRecord
);

router.get("/", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getAllRecords);


router.get("/:id", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getSingleRecord);


router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  updateRecordValidator,
  validate,
  updateRecord
);

router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteRecord);

module.exports = router;