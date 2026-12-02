const isAdmin = (req, res, next) => {
    try {
        if (req.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only."
            });
        }

        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Admin authorization failed"
        });
    }
};

export default isAdmin;