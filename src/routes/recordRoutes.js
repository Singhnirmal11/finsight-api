const express = require("express");
const router = express.Router();

const {
  createRecord,
  getAllRecords,
  getSingleRecord,
  updateRecord,
  deleteRecord
} = require("../controllers/recordController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


router.post("/", authMiddleware, authorizeRoles("admin"), createRecord);


router.get("/", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getAllRecords);


router.get("/:id", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getSingleRecord);


router.put("/:id", authMiddleware, authorizeRoles("admin"), updateRecord);


router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteRecord);

module.exports = router;