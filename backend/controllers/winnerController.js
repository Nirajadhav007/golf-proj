const Winner = require("../models/Winner");


// USER UPLOAD PROOF
exports.uploadProof = async (req, res) => {

  try {

    const { winnerId } = req.body;

    const winner = await Winner.findById(winnerId);

    if (!winner)
      return res.status(404).json("Winner not found");

    winner.proof = req.file.path;

    await winner.save();

    res.json("Proof uploaded successfully");

  } catch (err) {

    res.status(500).json(err.message);

  }

};



// ADMIN VERIFY WINNER
exports.verifyWinner = async (req, res) => {

  try {

    const { winnerId, status } = req.body;

    const winner = await Winner.findById(winnerId);

    winner.status = status;

    await winner.save();

    res.json("Winner verification updated");

  } catch (err) {

    res.status(500).json(err.message);

  }

};



// ADMIN MARK PAYOUT COMPLETE
exports.markPayout = async (req, res) => {

  try {

    const { winnerId } = req.body;

    const winner = await Winner.findById(winnerId);

    winner.payoutStatus = "paid";

    await winner.save();

    res.json("Payout marked as completed");

  } catch (err) {

    res.status(500).json(err.message);

  }

};