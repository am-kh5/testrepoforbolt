// controllers/inquiry.controller.js
import Inquiry from "../models/inquiry.model.js";
import Post from "../models/post.model.js";

// Create a new inquiry
export const createInquiry = async (req, res) => {
  try {
    const { postId, description } = req.body;
    const userId = req.user._id.toString(); // from JWT (use _id)
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    if (post.userId.toString() === userId) {
      return res.status(400).json({ message: "You cannot inquire about your own post" });
    }
    const existingInquiry = await Inquiry.findOne({ userId, postId });
    if (existingInquiry) {
      return res.status(400).json({ message: "You already sent an inquiry for this post" });
    }
    const inquiry = new Inquiry({
      userId,
      ownerId: post.userId,
      postId,
      description,
      state: "pending",
    });
    await inquiry.save();
    res.status(201).json({ message: "Inquiry sent successfully", inquiry });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ userId: req.user._id })
      .populate("postId", "title description userId")
      .sort({ createdAt: -1 });

    res.status(200).json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all inquiries for posts owned by current user (as post owner)
export const getInquiriesForMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ userId: req.user._id }).select("_id");
    const postIds = posts.map(post => post._id);

    const inquiries = await Inquiry.find({ postId: { $in: postIds } })
      .populate("userId", "fullName email") // populate inquirer info
      .populate("postId", "title description")
      .sort({ createdAt: -1 });

    if (inquiries.length === 0) {
      return res.status(200).json({ message: "You have no inquiries for your posts." });
    }

    res.status(200).json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Update inquiry state (approve/reject)
export const updateInquiryState = async (req, res) => {
  try {
    const { inquiry_id } = req.params;
    const { state } = req.body;

    if (!["approved", "rejected"].includes(state)) {
      return res.status(400).json({ message: "Invalid state" });
    }

    const inquiry = await Inquiry.findById(inquiry_id).populate("postId");
    if (!inquiry) {
      return res.status(404).json({ message: "Inquiry not found" });
    }

    // Ensure only the post owner can update
    if (inquiry.postId.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this inquiry" });
    }

    inquiry.state = state;
    await inquiry.save();

    res.status(200).json({ message: `Inquiry ${state} successfully`, inquiry });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
