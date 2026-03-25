const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  role: {
    type: String,
    default: "user"
  },

  subscriptionStatus: {
    type: String,
    default: "inactive"
  },

  subscriptionType: String,

  renewalDate: Date,

  charity: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Charity"
  },

  charityPercentage: {
    type: Number,
    default: 10
  },

  totalWinnings: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("User", userSchema);