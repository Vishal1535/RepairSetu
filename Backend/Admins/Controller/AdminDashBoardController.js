import mongoose from "mongoose";
import BookingModel from "../../Booking/Model/BookingModel.js";
import UserModel from "../../User/Model/user.js";

// Helper: Pagination
const getPagination = (page, limit) => {
  const currentPage = Math.max(1, Number(page) || 1);
  const perPage = Math.min(50, Math.max(1, Number(limit) || 10));

  return {
    currentPage,
    perPage,
    skip: (currentPage - 1) * perPage,
  };
};

// Helper: Safe search regex
const escapeRegex = (value = "") => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// ========================================
// 1. ADMIN DASHBOARD STATISTICS
// ========================================

export const getAdminDashboard = async (req, res) => {
  try {
    // Indian current year
    const currentYear = Number(
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
      }).format(new Date()),
    );

    // Month names
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const [
      totalUsers,
      totalMechanics,
      activeUsers,
      blockedUsers,
      totalBookings,
      pendingBookings,
      acceptedBookings,
      rejectedBookings,
      cancelledBookings,
      inProgressBookings,
      completedBookings,
      recentBookings,
      monthlyResults,
      yearlyResults,
    ] = await Promise.all([
      UserModel.countDocuments({ role: "user" }),

      UserModel.countDocuments({ role: "mechanic" }),

      UserModel.countDocuments({
        role: "user",
        isActive: true,
      }),

      UserModel.countDocuments({
        role: "user",
        isActive: false,
      }),

      BookingModel.countDocuments(),

      BookingModel.countDocuments({ status: "pending" }),

      BookingModel.countDocuments({ status: "accepted" }),

      BookingModel.countDocuments({ status: "rejected" }),

      BookingModel.countDocuments({ status: "cancelled" }),

      BookingModel.countDocuments({ status: "in-progress" }),

      BookingModel.countDocuments({ status: "completed" }),

      BookingModel.find()
        .populate("user", "name email phone profilePhoto")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),

      // MONTHLY BOOKINGS - Current year
      BookingModel.aggregate([
        {
          $match: {
            createdAt: { $type: "date" },
          },
        },
        {
          $addFields: {
            bookingYear: {
              $year: {
                date: "$createdAt",
                timezone: "Asia/Kolkata",
              },
            },
            bookingMonth: {
              $month: {
                date: "$createdAt",
                timezone: "Asia/Kolkata",
              },
            },
          },
        },
        {
          $match: {
            bookingYear: currentYear,
          },
        },
        {
          $group: {
            _id: "$bookingMonth",
            bookings: { $sum: 1 },
          },
        },
        {
          $sort: { _id: 1 },
        },
      ]),

      // YEARLY BOOKINGS - All available years
      BookingModel.aggregate([
        {
          $match: {
            createdAt: { $type: "date" },
          },
        },
        {
          $group: {
            _id: {
              $year: {
                date: "$createdAt",
                timezone: "Asia/Kolkata",
              },
            },
            bookings: { $sum: 1 },
          },
        },
        {
          $sort: { _id: 1 },
        },
      ]),
    ]);

    // Add all 12 months, including months with zero bookings
    const monthlyBookings = monthNames.map((month, index) => {
      const found = monthlyResults.find((item) => item._id === index + 1);

      return {
        month,
        bookings: found ? found.bookings : 0,
      };
    });

    // Year-wise booking data
    const yearlyBookings = yearlyResults.map((item) => ({
      year: String(item._id),
      bookings: item.bookings,
    }));

    return res.status(200).json({
      success: true,
      message: "Admin dashboard data fetched successfully",

      statistics: {
        totalUsers,
        totalMechanics,
        activeUsers,
        blockedUsers,

        totalBookings,
        pendingBookings,
        acceptedBookings,
        rejectedBookings,
        cancelledBookings,
        inProgressBookings,
        completedBookings,
      },

      monthlyBookings,
      yearlyBookings,
      recentBookings,
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard data",
    });
  }
};

// ========================================
// 2. GET ALL USERS
// ========================================

export const getAllUsers = async (req, res) => {
  try {
    const { page, limit } = req.query;
    const { currentPage, perPage, skip } = getPagination(page, limit);

    const { search, status } = req.query;

    const filter = {
      role: "user",
    };

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), "i");

      filter.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
      ];
    }

    if (status === "active") {
      filter.isActive = true;
    }

    if (status === "blocked") {
      filter.isActive = false;
    }

    const [users, totalUsers] = await Promise.all([
      UserModel.find(filter)
        .select("-password -otp -otpExpires")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(perPage)
        .lean(),

      UserModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",

      users,

      pagination: {
        totalUsers,
        currentPage,
        totalPages: Math.ceil(totalUsers / perPage),
        perPage,
      },
    });
  } catch (error) {
    console.error("Get All Users Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch users",
    });
  }
};

// ========================================
// 3. BLOCK / UNBLOCK USER
// ========================================

export const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await UserModel.findOne({
      _id: id,
      role: "user",
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.isActive = !user.isActive;

    await user.save();

    return res.status(200).json({
      success: true,
      message: user.isActive
        ? "User unblocked successfully"
        : "User blocked successfully",

      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error("Update User Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update user status",
    });
  }
};

// ========================================
// 4. GET ALL MECHANICS
// ========================================

export const getAllMechanics = async (req, res) => {
  try {
    const { page, limit, search, status } = req.query;

    const { currentPage, perPage, skip } = getPagination(page, limit);

    const filter = {
      role: "mechanic",
    };

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), "i");

      filter.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
      ];
    }

    if (status === "active") {
      filter.isActive = true;
    }

    if (status === "blocked") {
      filter.isActive = false;
    }

    const [mechanics, totalMechanics] = await Promise.all([
      UserModel.find(filter)
        .select("-password -otp -otpExpires")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(perPage)
        .lean(),

      UserModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Mechanics fetched successfully",

      mechanics,

      pagination: {
        totalMechanics,
        currentPage,
        totalPages: Math.ceil(totalMechanics / perPage),
        perPage,
      },
    });
  } catch (error) {
    console.error("Get All Mechanics Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch mechanics",
    });
  }
};

// ========================================
// 5. BLOCK / UNBLOCK MECHANIC
// ========================================

export const updateMechanicStatus = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mechanic ID",
      });
    }

    const mechanic = await UserModel.findOne({
      _id: id,
      role: "mechanic",
    });

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    mechanic.isActive = !mechanic.isActive;

    await mechanic.save();

    return res.status(200).json({
      success: true,
      message: mechanic.isActive
        ? "Mechanic unblocked successfully"
        : "Mechanic blocked successfully",

      mechanic: {
        _id: mechanic._id,
        name: mechanic.name,
        email: mechanic.email,
        isActive: mechanic.isActive,
      },
    });
  } catch (error) {
    console.error("Update Mechanic Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update mechanic status",
    });
  }
};

// ========================================
// 6. GET ALL BOOKINGS
// ========================================

export const getAllBookings = async (req, res) => {
  try {
    const { page, limit, status, service, search } = req.query;

    const { currentPage, perPage, skip } = getPagination(page, limit);

    const filter = {};

    const validStatuses = [
      "pending",
      "accepted",
      "rejected",
      "cancelled",
      "in-progress",
      "completed",
    ];

    if (status && status !== "all") {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking status",
        });
      }

      filter.status = status;
    }

    if (service) {
      filter.service = new RegExp(`^${escapeRegex(service.trim())}$`, "i");
    }

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), "i");

      filter.$or = [{ service: searchRegex }, { description: searchRegex }];
    }

    const [bookings, totalBookings] = await Promise.all([
      BookingModel.find(filter)
        .populate("user", "name email phone profilePhoto")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(perPage)
        .lean(),

      BookingModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",

      bookings,

      pagination: {
        totalBookings,
        currentPage,
        totalPages: Math.ceil(totalBookings / perPage),
        perPage,
      },
    });
  } catch (error) {
    console.error("Get All Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch bookings",
    });
  }
};

// ========================================
// 7. GET SINGLE BOOKING DETAILS
// ========================================

export const getBookingDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await BookingModel.findById(id)
      .populate("user", "name email phone profilePhoto")
      .populate({
        path: "mechanic",
        select: "shopName experience serviceCharges user",
        populate: {
          path: "user",
          select: "name email phone profilePhoto",
        },
      })
      .lean();

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking details fetched successfully",
      booking,
    });
  } catch (error) {
    console.error("Get Booking Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch booking details",
    });
  }
};
