import MechanicModel from "../../Model/MechanicModel.js";
import BookingModel from "../../../Booking/Model/BookingModel.js";
import ReviewModel from "../../Model/ReviewModel.js";

// ======================================
// HELPER: GET LOGGED-IN MECHANIC
// ======================================

const getLoggedInMechanic = async (userId) => {
  return await MechanicModel.findOne({
    user: userId,
  });
};

// ======================================
// 1. GET MECHANIC DASHBOARD STATUS
// ======================================

export const getMechanicDashboardStatus = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Mechanic dashboard status fetched successfully",

      stats: {
        isAvailable: mechanic.isAvailable,
        isApproved: mechanic.isApproved,
      },
    });
  } catch (error) {
    console.error("Mechanic Dashboard Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch mechanic dashboard status",
    });
  }
};

// ======================================
// 2. GET MECHANIC BOOKING STATISTICS
// ======================================

export const getMechanicBookingStats = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const result = await BookingModel.aggregate([
      {
        $match: {
          mechanic: mechanic._id,
        },
      },

      {
        $group: {
          _id: null,

          totalBookings: {
            $sum: 1,
          },

          pendingBookings: {
            $sum: {
              $cond: [{ $eq: ["$status", "pending"] }, 1, 0],
            },
          },

          acceptedBookings: {
            $sum: {
              $cond: [{ $eq: ["$status", "accepted"] }, 1, 0],
            },
          },

          activeJobs: {
            $sum: {
              $cond: [{ $eq: ["$status", "in-progress"] }, 1, 0],
            },
          },

          completedJobs: {
            $sum: {
              $cond: [{ $eq: ["$status", "completed"] }, 1, 0],
            },
          },

          rejectedBookings: {
            $sum: {
              $cond: [{ $eq: ["$status", "rejected"] }, 1, 0],
            },
          },

          cancelledBookings: {
            $sum: {
              $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0],
            },
          },
        },
      },
    ]);

    const stats = result[0] || {
      totalBookings: 0,
      pendingBookings: 0,
      acceptedBookings: 0,
      activeJobs: 0,
      completedJobs: 0,
      rejectedBookings: 0,
      cancelledBookings: 0,
    };

    return res.status(200).json({
      success: true,
      message: "Booking statistics fetched successfully",
      stats,
    });
  } catch (error) {
    console.error("Mechanic Booking Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch booking statistics",
    });
  }
};

// ======================================
// 3. GET MECHANIC REVIEW STATISTICS
// ======================================

export const getMechanicReviewStats = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const result = await ReviewModel.aggregate([
      {
        $match: {
          mechanic: mechanic._id,
        },
      },

      {
        $group: {
          _id: null,

          totalReviews: {
            $sum: 1,
          },

          averageRating: {
            $avg: "$rating",
          },

          fiveStarReviews: {
            $sum: {
              $cond: [{ $eq: ["$rating", 5] }, 1, 0],
            },
          },

          fourStarReviews: {
            $sum: {
              $cond: [{ $eq: ["$rating", 4] }, 1, 0],
            },
          },

          threeStarReviews: {
            $sum: {
              $cond: [{ $eq: ["$rating", 3] }, 1, 0],
            },
          },

          twoStarReviews: {
            $sum: {
              $cond: [{ $eq: ["$rating", 2] }, 1, 0],
            },
          },

          oneStarReviews: {
            $sum: {
              $cond: [{ $eq: ["$rating", 1] }, 1, 0],
            },
          },
        },
      },
    ]);

    const stats = result[0] || {
      totalReviews: 0,
      averageRating: 0,
      fiveStarReviews: 0,
      fourStarReviews: 0,
      threeStarReviews: 0,
      twoStarReviews: 0,
      oneStarReviews: 0,
    };

    return res.status(200).json({
      success: true,
      message: "Review statistics fetched successfully",

      stats: {
        ...stats,
        averageRating: Number((stats.averageRating || 0).toFixed(1)),
      },
    });
  } catch (error) {
    console.error("Mechanic Review Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch review statistics",
    });
  }
};

// ======================================
// 4. GET LATEST 5 MECHANIC REVIEWS
// ======================================

export const getRecentMechanicReviews = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const reviews = await ReviewModel.find({
      mechanic: mechanic._id,
    })
      .populate({
        path: "user",
        select: "name profilePhoto",
      })
      .sort({
        createdAt: -1,
      })
      .limit(5)
      .select("rating comment user createdAt booking");

    return res.status(200).json({
      success: true,
      message: "Recent reviews fetched successfully",
      reviews,
    });
  } catch (error) {
    console.error("Recent Mechanic Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch recent reviews",
    });
  }
};

// ======================================
// 5. GET LAST 1 MONTH EARNINGS
// ======================================

export const getMechanicOneMonthEarnings = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const now = new Date();

    // Last one month
    const oneMonthAgo = new Date(now);
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    const result = await BookingModel.aggregate([
      {
        $match: {
          mechanic: mechanic._id,
          status: "completed",

          completedAt: {
            $gte: oneMonthAgo,
            $lte: now,
          },
        },
      },

      {
        $group: {
          _id: null,

          totalEarnings: {
            $sum: {
              $ifNull: ["$finalPrice", 0],
            },
          },

          totalCompletedJobs: {
            $sum: 1,
          },
        },
      },
    ]);

    const earnings = result[0] || {
      totalEarnings: 0,
      totalCompletedJobs: 0,
    };

    const averageBookingValue =
      earnings.totalCompletedJobs > 0
        ? Math.round(earnings.totalEarnings / earnings.totalCompletedJobs)
        : 0;

    return res.status(200).json({
      success: true,
      message: "Last 1 month earnings fetched successfully",

      period: {
        startDate: oneMonthAgo,
        endDate: now,
      },

      earnings: {
        totalEarnings: earnings.totalEarnings,
        totalCompletedJobs: earnings.totalCompletedJobs,
        averageBookingValue,
      },
    });
  } catch (error) {
    console.error("One Month Earnings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch last 1 month earnings",
    });
  }
};

// ======================================
// 6. GET LAST 12 MONTHS EARNINGS
// ======================================

export const getMechanicTwelveMonthEarnings = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const now = new Date();

    // Current month + previous 11 months
    const twelveMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1);

    const result = await BookingModel.aggregate([
      {
        $match: {
          mechanic: mechanic._id,
          status: "completed",

          completedAt: {
            $gte: twelveMonthsAgo,
            $lte: now,
          },
        },
      },

      {
        $group: {
          _id: {
            year: {
              $year: "$completedAt",
            },

            month: {
              $month: "$completedAt",
            },
          },

          totalEarnings: {
            $sum: {
              $ifNull: ["$finalPrice", 0],
            },
          },

          completedJobs: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    // Include zero earning months
    const monthlyEarnings = [];

    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      const monthData = result.find(
        (item) => item._id.year === year && item._id.month === month,
      );

      monthlyEarnings.push({
        year,
        month,

        monthName: date.toLocaleString("en-IN", {
          month: "short",
        }),

        totalEarnings: monthData?.totalEarnings || 0,

        completedJobs: monthData?.completedJobs || 0,
      });
    }

    // Calculate 12 months total earnings
    const totalEarnings = monthlyEarnings.reduce(
      (total, item) => total + item.totalEarnings,
      0,
    );

    // Calculate total completed jobs
    const totalCompletedJobs = monthlyEarnings.reduce(
      (total, item) => total + item.completedJobs,
      0,
    );

    const averageBookingValue =
      totalCompletedJobs > 0
        ? Math.round(totalEarnings / totalCompletedJobs)
        : 0;

    return res.status(200).json({
      success: true,
      message: "Last 12 months earnings fetched successfully",

      period: {
        startDate: twelveMonthsAgo,
        endDate: now,
      },

      earnings: {
        totalEarnings,
        totalCompletedJobs,
        averageBookingValue,
      },

      monthlyEarnings,
    });
  } catch (error) {
    console.error("Twelve Month Earnings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch last 12 months earnings",
    });
  }
};
