import Post from "../models/post.model.js";
import cloudinary from "../lib/cloudinary.js";

export const createPost = async (req, res) => {
  try {
    const {
      userId,
      title,
      description,
      location,
      dimensions,
      price_per_month,
      images, // array of base64 image strings or file URLs
    } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "Cannot create anonymous post" });
    }

    if (!title || !description || !location || !dimensions || !price_per_month || !images || images.length === 0) {
      return res.status(400).json({ message: "Please fill all required fields and upload at least one image" });
    }

    // Upload multiple images to cloudinary
    const uploadedImages = await Promise.all(
      images.map(async (image) => {
        const result = await cloudinary.uploader.upload(image);
        return result.secure_url;
      })
    );

    const newPost = new Post({
      userId,
      title,
      description,
      location,
      dimensions,
      price_per_month,
      added_pictures: uploadedImages,
    });

    const savedPost = await newPost.save();

    res.status(201).json(savedPost);
  } catch (error) {
    console.error("Error in createPost controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const viewPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 }) 
      .populate("userId", "fullName profilePicture");

    res.status(200).json(posts);
  } catch (error) {
    console.error("Error in viewPosts:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const editPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const {
      title,
      description,
      location,
      dimensions,
      price_per_month,
      images, // new images (optional)
    } = req.body;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    let updatedImages = post.added_pictures;
    if (images && images.length > 0) {
      updatedImages = await Promise.all(
        images.map(async (img) => {
          const uploaded = await cloudinary.uploader.upload(img);
          return uploaded.secure_url;
        })
      );
    }

    post.title = title || post.title;
    post.description = description || post.description;
    post.location = location || post.location;
    post.dimensions = dimensions || post.dimensions;
    post.price_per_month = price_per_month || post.price_per_month;
    post.added_pictures = updatedImages;

    const updatedPost = await post.save();
    res.status(200).json(updatedPost);
  } catch (error) {
    console.error("Error in editPost:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const deletePost = async (req, res) => {
  try {
    const postId = req.params.id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    await Post.findByIdAndDelete(postId);
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error in deletePost:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};




