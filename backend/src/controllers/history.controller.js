import SearchHistory from "../models/searchhistory.model.js";
export const addSearchHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { location_filter, dimension_filter, price_range_filter } = req.body;

    const newSearch = new SearchHistory({
      user_id: userId,
      location_filter,
      dimension_filter,
      price_range_filter,
      timestamp: new Date()
    });

    await newSearch.save();
    res.status(201).json({ message: "Search history saved", search: newSearch });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get recent 8 search history items
export const getRecentSearches = async (req, res) => {
  try {
    const userId = req.user._id;
    const searches = await SearchHistory.find({ user_id: userId })
      .sort({ timestamp: -1 })
      .limit(8);

    res.status(200).json(searches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get full search history for user
export const getFullSearchHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const searches = await SearchHistory.find({ user_id: userId })
      .sort({ timestamp: -1 });

    res.status(200).json(searches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a search history entry by ID
export const deleteSearchHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    // Find the search history entry to verify ownership
    const searchEntry = await SearchHistory.findById(id);
    if (!searchEntry) {
      return res.status(404).json({ message: "Search history entry not found" });
    }

    if (searchEntry.user_id.toString() !== userId.toString()) {
      return res.status(403).json({ message: "You are not authorized to delete this entry" });
    }

    await SearchHistory.findByIdAndDelete(id);
    res.status(200).json({ message: "Search history entry deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
