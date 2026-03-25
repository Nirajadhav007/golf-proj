const User = require("../models/User");
const Charity = require("../models/Charity");
const Draw = require("../models/Draw");
const Winner = require("../models/Winner");


// ADMIN ANALYTICS
exports.getAdminStats = async (req, res) => {

  try {

    const totalUsers = await User.countDocuments();

    const totalCharities = await Charity.countDocuments();

    const totalDraws = await Draw.countDocuments();

    const totalWinners = await Winner.countDocuments();

    res.json({
      totalUsers,
      totalCharities,
      totalDraws,
      totalWinners
    });

  } catch (err) {

    res.status(500).json(err.message);

  }

};