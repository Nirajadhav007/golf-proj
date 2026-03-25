const mongoose = require("mongoose");

const drawSchema = new mongoose.Schema({

  numbers: {
    type: [Number],
    required: true
  },

  month: Number,

  year: Number,

  published: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Draw", drawSchema);