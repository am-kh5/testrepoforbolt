// controllers/interest.controller.js
import Interest from "../models/interest.model.js";
import Post from "../models/post.model.js";

// Save (create interest)
export const createInterest = async (req, res) => {
  try {
    const userId = req.user._id; // from auth middleware
    const { postId } = req.body;

    if (!postId) {
      return res.status(400).json({ message: "Post ID is required" });
    }

    // Prevent duplicate interest
    const existingInterest = await Interest.findOne({ userId, postId });
    if (existingInterest) {
      return res.status(400).json({ message: "You already saved this post" });
    }

    // Create interest
    const newInterest = new Interest({ userId, postId });
    const savedInterest = await newInterest.save();

    // Increment save_count in Post
    await Post.findByIdAndUpdate(postId, { $inc: { save_count: 1 } });

    res.status(201).json(savedInterest);
  } catch (error) {
    console.error("Error in createInterest controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// View all saved posts for the logged-in user
export const viewInterests = async (req, res) => {
  try {
    const interests = await Interest.find({ userId: req.user._id })
      .sort({ interested_on: -1 })
      .populate("userId", "fullName profilePicture")
      .populate("postId", "title location price_per_month added_pictures");

    res.status(200).json(interests);
  } catch (error) {
    console.error("Error in viewInterests controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Unsave (delete interest)
export const deleteInterest = async (req, res) => {
  try {
    const { id } = req.params;

    const interest = await Interest.findByIdAndDelete(id);
    if (!interest) {
      return res.status(404).json({ message: "Interest not found" });
    }

    // Decrement save_count in Post
    await Post.findByIdAndUpdate(interest.postId, { $inc: { save_count: -1 } });

    res.status(200).json({ message: "Interest deleted successfully" });
  } catch (error) {
    console.error("Error in deleteInterest controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
