 import express from "express";
  const router = express.Router();
import { createPost,viewPosts,editPost,deletePost} from "../controllers/post.controller.js";

router.post("/post-create", createPost);
router.get("/home",viewPosts);
router.put("/user/post-edit/:id", editPost); 
router.delete("/user/post-delete/:id", deletePost); 

export default router ; 


