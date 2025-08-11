import PostView from "../models/postview.model.js";
import Post from "../models/post.model.js";

// Record a view
export const recordPostView = async (req, res) => {
  try {
    const { postId } = req.params; // post ID from URL
    const userId = req.user._id; // assuming you use auth middleware

    // 1️⃣ Check if the post exists
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // 2️⃣ Check if the user already viewed this post
    const existingView = await PostView.findOne({ userId, postId });
    if (!existingView) {
      // Create new view entry
      await PostView.create({ userId, postId });

      // Increment view_count
      post.view_count += 1;
      await post.save();
    }

    // 3️⃣ Return the updated post data
    res.status(200).json({
      message: "View recorded",
      post
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
