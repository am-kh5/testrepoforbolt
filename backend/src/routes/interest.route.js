import express from "express";
const router = express.Router();
import { createInterest, viewInterests, deleteInterest } from "../controllers/interest.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
router.post("/interest-create",protectRoute, createInterest);
router.get("/interests",protectRoute, viewInterests);
router.delete("/interest-delete/:id", protectRoute,deleteInterest);
export default router;

