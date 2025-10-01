import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Voter from "./models/Voter.js";
import Vote from "./models/Vote.js";

const app = express();
app.use(express.json());
app.use(cors());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/campusVote")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error(err));

// Register Voter
app.post("/api/voters", async (req, res) => {
  try {
    const voter = new Voter(req.body);
    await voter.save();
    res.json({ message: "Voter registered successfully" });
  } catch (err) {
    res.json({ message: "Error: " + err.message });
  }
});

// Cast Vote
app.post("/api/vote", async (req, res) => {
  try {
    const existingVote = await Vote.findOne({ studentId: req.body.studentId });
    if (existingVote) {
      return res.json({ message: "You have already voted!" });
    }

    const vote = new Vote(req.body);
    await vote.save();
    res.json({ message: "Vote cast successfully!" });
  } catch (err) {
    res.json({ message: "Error: " + err.message });
  }
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
