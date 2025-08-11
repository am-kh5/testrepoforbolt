import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // inquirer
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // post owner
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  state: { 
    type: String, 
    enum: ["pending", "approved", "rejected"], 
    default: "pending"
  },
  message: { type: String, trim: true },
  description: { type: String } // optional long description
}, { timestamps: true });

const Inquiry = mongoose.model("Inquiry", inquirySchema);
export default Inquiry;
