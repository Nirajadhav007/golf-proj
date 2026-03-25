const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  score: {
    type: Number,
    min: 1,
    max: 45
  },

  date: Date

});

module.exports = mongoose.model("Score", scoreSchema);