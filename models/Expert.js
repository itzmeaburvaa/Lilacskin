const mongoose = require("mongoose");

const ExpertSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  location: String,
  image: String
});

module.exports = mongoose.model("Expert", ExpertSchema);
