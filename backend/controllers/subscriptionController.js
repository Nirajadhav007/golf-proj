const User = require("../models/User");


// ACTIVATE SUBSCRIPTION
exports.activateSubscription = async (req, res) => {

  try {

    const { type } = req.body; // monthly OR yearly

    const user = await User.findById(req.user);

    let renewalDate;

    if (type === "monthly") {

      renewalDate = new Date();
      renewalDate.setMonth(renewalDate.getMonth() + 1);

    } else if (type === "yearly") {

      renewalDate = new Date();
      renewalDate.setFullYear(renewalDate.getFullYear() + 1);

    } else {

      return res.status(400).json("Invalid plan");

    }

    user.subscriptionStatus = "active";
    user.subscriptionType = type;
    user.renewalDate = renewalDate;

    await user.save();

    res.json({
      message: "Subscription activated",
      subscriptionType: type,
      renewalDate
    });

  } catch (err) {

    res.status(500).json(err.message);

  }

};



// GET SUBSCRIPTION STATUS
exports.getSubscriptionStatus = async (req, res) => {

  try {

    const user = await User.findById(req.user);

    res.json({
      subscriptionStatus: user.subscriptionStatus,
      subscriptionType: user.subscriptionType,
      renewalDate: user.renewalDate
    });

  } catch (err) {

    res.status(500).json(err.message);

  }

};