import mongoose from "mongoose";    
const interestSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  interested_on: { type: Date, default: Date.now }
});
const Interest = mongoose.model("Interest", interestSchema);
export default Interest;
