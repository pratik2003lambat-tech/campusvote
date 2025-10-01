import mongoose from "mongoose";

const VoteSchema = new mongoose.Schema({
  studentId: String,
  candidate: String
});

export default mongoose.model("Vote", VoteSchema);
