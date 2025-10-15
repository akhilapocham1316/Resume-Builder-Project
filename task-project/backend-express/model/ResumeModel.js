var mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  image: { type: String },
  username: { type: String, required: true },
  role: { type: String },
  education: [
    {
      qualification: String,
      year: String,
      gpa: String,
      university: String,
      location: String,
    },
  ],
  professionalDescription: { type: String },
  careerDescription: { type: String },
  experiences: { type: String },
  skills: [
    { skillname: String, 
      proficiency: String 
    }
  ],

  achievements: { type: String },
  email: { type: String },
  number: { type: Number },
  address: { type: String },
});

module.exports = mongoose.model("ResumeFeilds", ResumeSchema);
