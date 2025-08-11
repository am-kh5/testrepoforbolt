import mongoose from "mongoose";
const userPreferencesSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, required: true },
  preferred_location: String,
  preferred_dimensions: String,
  preferred_price_range: String,
  last_updated: { type: Date, default: Date.now }
});
const UserPreference = mongoose.model("UserPreference", userPreferencesSchema);
export default UserPreference;