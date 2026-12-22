const { Schema, model } = require("mongoose");

const instructorSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  qualification: String,
  profile: String,
  courseTaught: {
    type: Number,
    deafault: 0,
  },
});

const Instructor = model("Instructor", instructorSchema);

module.exports = Instructor;
