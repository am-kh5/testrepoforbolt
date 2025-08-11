import mongoose from "mongoose";
const postReviewSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  post_id: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  review_text: String,
  rating: { type: Number, min: 1, max: 5 },
  reviewed_on: { type: Date, default: Date.now }
});
const PostReview = mongoose.model("PostReview", postReviewSchema);
export default PostReview;