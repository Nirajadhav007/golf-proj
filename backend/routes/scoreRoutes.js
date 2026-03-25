const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  addScore,
  getScores
} = require("../controllers/scoreController");


// ADD SCORE
router.post("/", auth, addScore);


// GET SCORES
router.get("/", auth, getScores);

module.exports = router;