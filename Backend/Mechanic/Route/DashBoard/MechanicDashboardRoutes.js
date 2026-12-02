import express from "express";

// Middleware
import { isAuthorized } from "../../../middleware/isAuthorized.js";
import { isMechanic } from "../../../middleware/isMechanic.js";

// Dashboard Controllers
import {
  getMechanicDashboardStatus,
  getMechanicBookingStats,
  getMechanicReviewStats,
  getRecentMechanicReviews,
  getMechanicOneMonthEarnings,
  getMechanicTwelveMonthEarnings,
} from "../../Controller/DashBoard/MechanicDashBoard.js";

const mechanicDashboardRoute = express.Router();

// Authentication and mechanic authorization
mechanicDashboardRoute.use(isAuthorized, isMechanic);

// 1. Dashboard Status
mechanicDashboardRoute.get("/dashboard-status", getMechanicDashboardStatus);

// 2. Booking Statistics
mechanicDashboardRoute.get("/booking-statistics", getMechanicBookingStats);

// 3. Review Statistics
mechanicDashboardRoute.get("/review-statistics", getMechanicReviewStats);

// 4. Recent Reviews
mechanicDashboardRoute.get("/recent-reviews", getRecentMechanicReviews);

// 5. Last 1 Month Earnings
mechanicDashboardRoute.get(
  "/earnings/last-one-month",
  getMechanicOneMonthEarnings,
);

// 6. Last 12 Months Earnings
mechanicDashboardRoute.get(
  "/earnings/last-twelve-months",
  getMechanicTwelveMonthEarnings,
);

export default mechanicDashboardRoute;
