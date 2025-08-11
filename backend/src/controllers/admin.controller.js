import User from "../models/user.model.js";
import Post from "../models/post.model.js"; 
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password"); // exclude passwords
        res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};


export const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        await user.deleteOne();
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const deletePostAsAdmin = async (req, res) => {
  try {
    const postId = req.params.id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    await post.deleteOne();
    res.status(200).json({ message: "Post deleted successfully by admin" });
  } catch (error) {
    console.error("Error deleting post by admin:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
