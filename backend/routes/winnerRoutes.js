const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const {

  uploadProof,
  verifyWinner,
  markPayout

} = require("../controllers/winnerController");


// USER UPLOAD PROOF
router.post("/upload-proof", auth, upload.single("proof"), uploadProof);


// ADMIN VERIFY WINNER
router.post("/verify", auth, verifyWinner);


// ADMIN MARK PAYOUT
router.post("/payout", auth, markPayout);


module.exports = router;