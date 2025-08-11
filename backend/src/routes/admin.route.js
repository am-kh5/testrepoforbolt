import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getAllUsers, deleteUser } from "../controllers/admin.controller.js";
import { isAdmin } from "../middleware/auth.middleware.js";
import { deletePostAsAdmin } from "../controllers/admin.controller.js"; 
const router = express.Router();
router.get("/admin/users", protectRoute, isAdmin, getAllUsers);
router.delete("/admin/users/:id", protectRoute, isAdmin, deleteUser);
router.delete("/admin/posts/:id", protectRoute, isAdmin, deletePostAsAdmin);

export default router;