import express from "express";
import {
  createInquiry,
  getMyInquiries,
  getInquiriesForMyPosts,
  updateInquiryState
} from "../controllers/inquiry.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
const router = express.Router();
router.post("/inquiry-create", protectRoute, createInquiry);
router.get("/inquiry/my", protectRoute, getMyInquiries);
router.get("/inquiry/received", protectRoute, getInquiriesForMyPosts);
router.put("/inquiry/:inquiry_id/state", protectRoute, updateInquiryState);

export default router;
