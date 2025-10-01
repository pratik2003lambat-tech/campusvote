import mongoose from "mongoose";

const VoterSchema = new mongoose.Schema({
  name: String,
  studentId: { type: String, unique: true },
  booth: String
});

export default mongoose.model("Voter", VoterSchema);
