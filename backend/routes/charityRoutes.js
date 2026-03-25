const express = require("express");

const router = express.Router();

const {
  addCharity,
  getCharities
} = require("../controllers/charityController");

router.post("/", addCharity);

router.get("/", getCharities);

module.exports = router;