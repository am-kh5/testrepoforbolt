import mongoose from "mongoose";
const searchHistorySchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  location_filter: String,
  dimension_filter: String,
  price_range_filter: String,
  timestamp: { type: Date, default: Date.now }
});
const SearchHistory = mongoose.model("SearchHistory", searchHistorySchema);
export default SearchHistory;   
