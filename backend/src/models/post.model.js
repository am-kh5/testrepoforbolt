import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  location: {
    type: String
  },
  dimensions: {
    type: String,
    required: true
  },
  price_per_month: {
    type: Number
  },
  added_pictures: {
    type: [String],
    default: []
  },
  view_count: {
    type: Number,
    default: 0
  },
  save_count: {
    type: Number,
    default: 0
  },
  is_available: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Post = mongoose.model("Post", postSchema);
export default Post;

