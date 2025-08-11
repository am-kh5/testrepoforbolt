//const express = require('express');
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { connectDB } from "./lib/db.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());
import authRoutes from "./routes/auth.route.js";

const port = process.env.PORT ; 
app.use("/api/auth",authRoutes);
import profileRoutes from "./routes/profile.route.js";
import { protectRoute } from "./middleware/auth.middleware.js";
app.use("/api",protectRoute,profileRoutes);
import adminRoutes from "./routes/admin.route.js";
app.use("/api",protectRoute,adminRoutes);
import postRoutes from "./routes/post.route.js";
app.use("/api",protectRoute,postRoutes);
import interestRoutes from "./routes/interest.route.js";
app.use("/api",protectRoute,interestRoutes);
import reviewRoutes from "./routes/review.route.js";
app.use("/api",protectRoute,reviewRoutes);
import inquiryRoutes from "./routes/inquiry.route.js";
app.use("/api",protectRoute,inquiryRoutes);
import historyRoutes from "./routes/history.route.js";
app.use("/api",protectRoute,historyRoutes);
import postViewRoutes from "./routes/postview.route.js";
app.use("/api",protectRoute,postViewRoutes);


app.listen(port,()=>{
    console.log("server is running on port 5000");
    connectDB();
})