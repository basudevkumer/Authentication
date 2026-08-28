const express = require("express");
const router = express.Router();
const {
  signUp,
  logIn,
  profile,
  varifyOtp,
  resetOtp,
  getAllUser,
  deleteUser,
} = require("../controller/authController");
const protect = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/roleMiddleware");

router.post("/signup", signUp);
router.post("/login", logIn);
router.get("/getprofile", protect, profile);
router.post("/verify-otp", varifyOtp);
router.post("/restotp", resetOtp);
router.get("/users", protect, isAdmin, getAllUser);
router.delete("/user/:id", protect, isAdmin, deleteUser);

module.exports = router;
