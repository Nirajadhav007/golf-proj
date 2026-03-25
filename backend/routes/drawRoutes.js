const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const { runDraw } = require("../controllers/drawController");


// ADMIN RUN DRAW
router.post("/run", auth, runDraw);

module.exports = router;