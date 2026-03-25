const Score = require("../models/Score");


// ADD SCORE (KEEP ONLY LAST 5)
exports.addScore = async (req, res) => {

  try {

    const { score, date } = req.body;

    if(score < 1 || score > 45)
      return res.status(400).json("Score must be between 1 and 45");

    const scores = await Score.find({
      userId: req.user
    });

    // delete oldest if already 5 scores exist
    if(scores.length >= 5){

      const oldest = scores.sort(
        (a,b)=> new Date(a.date) - new Date(b.date)
      )[0];

      await Score.deleteOne({
        _id: oldest._id
      });

    }

    const newScore = await Score.create({
      userId: req.user,
      score,
      date
    });

    res.json(newScore);

  } catch(err){

    res.status(500).json(err.message);

  }

};



// GET USER SCORES (LATEST FIRST)
exports.getScores = async (req, res) => {

  try{

    const scores = await Score.find({
      userId: req.user
    }).sort({ date: -1 });

    res.json(scores);

  } catch(err){

    res.status(500).json(err.message);

  }

};