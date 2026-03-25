const mongoose = require("mongoose");

const winnerSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  drawId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Draw"
  },

  matchType: String,

  proof: String,

  status: {
    type: String,
    default: "pending"
  },

  payoutStatus: {
    type: String,
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Winner", winnerSchema);