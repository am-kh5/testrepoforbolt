import express from "express";
import { recordPostView } from "../controllers/postview.controller.js";
import  { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/:postId/view", protectRoute, recordPostView);

export default router;
