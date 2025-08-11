import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { createReview, editReview, deleteReview } from "../controllers/review.controller.js";

const router = express.Router();

router.post("/posts/:postId/reviews", protectRoute, createReview);
router.put("/reviews/:reviewId", protectRoute, editReview);
router.delete("/reviews/:reviewId", protectRoute, deleteReview);

export default router;
