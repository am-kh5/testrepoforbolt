import PostReview from "../models/postreview.model.js";

// Create a new review
export const createReview = async (req, res) => {
    try {
        const { postId } = req.params; // postId from URL
        const { review_text, rating } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ message: "Rating must be between 1 and 5" });
        }

        // Prevent duplicate review by the same user for the same post
        const existingReview = await PostReview.findOne({
            user_id: req.user._id,
            post_id: postId
        });
        if (existingReview) {
            return res.status(400).json({ message: "You have already reviewed this post" });
        }

        const review = new PostReview({
            user_id: req.user._id, // Always from logged-in user
            post_id: postId,
            review_text,
            rating
        });

        await review.save();
        res.status(201).json(review);
    } catch (error) {
        console.error("Error in createReview:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

// Edit a review
export const editReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const { review_text, rating } = req.body;

        const review = await PostReview.findById(reviewId);
        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        // Only review owner or admin can edit
        if (review.user_id.toString() !== req.user._id.toString() && req.user.accountType !== "admin") {
            return res.status(403).json({ message: "Not authorized to edit this review" });
        }

        if (rating && (rating < 1 || rating > 5)) {
            return res.status(400).json({ message: "Rating must be between 1 and 5" });
        }

        review.review_text = review_text ?? review.review_text;
        review.rating = rating ?? review.rating;
        await review.save();

        res.status(200).json({ message: "Review updated successfully", review });
    } catch (error) {
        console.error("Error in editReview:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

// Delete a review
export const deleteReview = async (req, res) => {
    try {
        const { reviewId } = req.params;

        const review = await PostReview.findById(reviewId);
        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        
        if (review.user_id.toString() !== req.user._id.toString() && req.user.accountType !== "admin") {
            return res.status(403).json({ message: "Not authorized to delete this review" });
        }

        await review.deleteOne();
        res.status(200).json({ message: "Review deleted successfully" });
    } catch (error) {
        console.error("Error in deleteReview:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};
