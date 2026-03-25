const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  activateSubscription,
  getSubscriptionStatus
} = require("../controllers/subscriptionController");


// ACTIVATE PLAN
router.post("/activate", auth, activateSubscription);


// CHECK STATUS
router.get("/status", auth, getSubscriptionStatus);


module.exports = router;