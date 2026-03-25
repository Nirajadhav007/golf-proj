const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  getDashboard
} = require("../controllers/dashboardController");


// USER DASHBOARD
router.get("/", auth, getDashboard);

module.exports = router;