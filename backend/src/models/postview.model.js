import mongoose from "mongoose";
const postViewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  viewed_on: { type: Date, default: Date.now }
});
const PostView = mongoose.model("PostView", postViewSchema);
export default PostView;