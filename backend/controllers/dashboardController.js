const User = require("../models/User");
const Score = require("../models/Score");
const Winner = require("../models/Winner");
const Charity = require("../models/Charity");


// USER DASHBOARD DATA
exports.getDashboard = async (req, res) => {

  try {

    const user = await User.findById(req.user)
      .populate("charity");

    const scores = await Score.find({
      userId: req.user
    }).sort({ date: -1 });

    const winnings = await Winner.find({
      userId: req.user
    });

    res.json({
      subscriptionStatus: user.subscriptionStatus,
      subscriptionType: user.subscriptionType,
      renewalDate: user.renewalDate,
      charity: user.charity,
      charityPercentage: user.charityPercentage,
      scores,
      winnings
    });

  } catch (err) {

    res.status(500).json(err.message);

  }

};