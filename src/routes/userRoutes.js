const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const userController = require("../controllers/userController");

// Get logged-in user profile
router.get("/me", auth, userController.getMe);

router.put("/update", auth, userController.updateUser);

router.put("/change-password", auth, userController.changePassword);

module.exports = router;
