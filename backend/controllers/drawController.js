const Draw = require("../models/Draw");
const Score = require("../models/Score");
const Winner = require("../models/Winner");


// GENERATE RANDOM 5 NUMBERS
const generateNumbers = () => {

  let numbers = [];

  while(numbers.length < 5){

    const num = Math.floor(Math.random() * 45) + 1;

    if(!numbers.includes(num)){
      numbers.push(num);
    }

  }

  return numbers;
};



// RUN DRAW (ADMIN)
exports.runDraw = async (req, res) => {

  try {

    const numbers = generateNumbers();

    const month = new Date().getMonth() + 1;
    const year = new Date().getFullYear();

    const draw = await Draw.create({
      numbers,
      month,
      year
    });

    // FIND ALL SCORES
    const scores = await Score.find();

    // GROUP BY USER
    const userScoresMap = {};

    scores.forEach(score => {

      if(!userScoresMap[score.userId]){
        userScoresMap[score.userId] = [];
      }

      userScoresMap[score.userId].push(score.score);

    });

    // MATCH WINNERS
    for(const userId in userScoresMap){

      const userScores = userScoresMap[userId];

      const matches = userScores.filter(score =>
        numbers.includes(score)
      ).length;

      let matchType = null;

      if(matches === 5)
        matchType = "5-match";

      else if(matches === 4)
        matchType = "4-match";

      else if(matches === 3)
        matchType = "3-match";


      if(matchType){

        await Winner.create({
          userId,
          drawId: draw._id,
          matchType
        });

      }

    }

    res.json({
      message: "Draw completed",
      numbers
    });

  } catch(err){

    res.status(500).json(err.message);

  }

};