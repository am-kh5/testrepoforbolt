import express from "express";
import {
  addSearchHistory,
  getRecentSearches,
  getFullSearchHistory,
  deleteSearchHistory
} from "../controllers/history.controller.js";

import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/searchHistory", protectRoute, addSearchHistory);
router.get("/searchHistory/recent", protectRoute, getRecentSearches);
router.get("/searchHistory/all", protectRoute, getFullSearchHistory);
router.delete("/searchHistory/:id", protectRoute, deleteSearchHistory);

export default router;
