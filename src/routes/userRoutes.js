const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getProfile,
  updateProfile,
  linkPartner,
} = require("../controllers/userController");

// Protected routes
router.get("/profile", auth, getProfile);
router.put("/profile", auth, updateProfile);
router.post("/link-partner", auth, linkPartner);

module.exports = router;
