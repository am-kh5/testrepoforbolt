import express from "express";
const router = express.Router();
import { getProfile } from "../controllers/profile.controller.js";
import { updateDetails } from "../controllers/profile.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";


router.get("/profile", getProfile);
router.put("/profile/details", protectRoute ,updateDetails);
export default router;