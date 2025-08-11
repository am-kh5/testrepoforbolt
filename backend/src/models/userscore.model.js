import mongoose from "mongoose";
const userScoreSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, required: true },
  total_points: { type: Number, default: 0 },
  offers_uploaded: { type: Number, default: 0 },
  last_updated: { type: Date, default: Date.now }
});
const UserScore = mongoose.model("UserScore", userScoreSchema);
export default UserScore;