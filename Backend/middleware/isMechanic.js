export const isMechanic = (req, res, next) => {
  try {
    // Check logged-in user's role
    if (req.role !== "mechanic") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Only mechanics can access this resource.",
      });
    }

    next();
  } catch (error) {
    console.error("Mechanic Middleware Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
