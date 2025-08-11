import User from "../models/user.model.js"; 

export const getProfile = async (req, res) => {
    try {
        const userId = req.user._id; // Assuming req.user is set by protectRoute middleware
        const userProfile = await User.findById(userId).select("-password"); // Exclude password from response
        
        if (!userProfile) {
            return res.status(404).json({ message: "User not found" });
        }
        
        res.status(200).json(userProfile);
    } catch (error) {
        console.log("Error in getProfile controller:", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};  
export const updateDetails = async (req, res) => {
    try {
        const userId = req.user._id;
        const { location, address } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                location,
                address,
            },
            { new: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "Details updated successfully",
            user: updatedUser
        });
    } catch (error) {
        console.log("Error in updateDetails controller:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};
