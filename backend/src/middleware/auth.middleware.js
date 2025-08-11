    import jwt from "jsonwebtoken";
    import User from "../models/user.model.js";
    export const protectRoute = async (req, res, next) => {
        try {
            const token = req.cookies.jwt;
            if (!token) {
                return res.status(401).json({ message: "Unauthorized" });
            }
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (!decoded || !decoded.userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }
            const user = await User.findById(decoded.userId).select("-password");
            if (!user) {
                return res.status(401).json({ message: "User not found" });
            }
            req.user = user;
            next();
        } catch (error) {
            return res.status(401).json({ message: "Unauthorized" });
            
        }
    };
    export const isAdmin = (req, res, next) => {
    if (req.user && req.user.accountType === "admin") {
        next();
    } else {
        return res.status(403).json({ message: "Forbidden: Admins only" });
    }
};

