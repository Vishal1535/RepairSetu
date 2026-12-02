import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// ======================================
// 1. GET DASHBOARD STATUS
// ======================================

export const getMechanicDashboardStatusThunk = createAsyncThunk(
  "mechanicDashboard/getDashboardStatus",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/dashboard-status", {
        withCredentials: true,
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch dashboard status",
      );
    }
  },
);

// ======================================
// 2. GET BOOKING STATISTICS
// ======================================

export const getMechanicBookingStatsThunk = createAsyncThunk(
  "mechanicDashboard/getBookingStats",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/booking-statistics", {
        withCredentials: true,
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch booking statistics",
      );
    }
  },
);

// ======================================
// 3. GET REVIEW STATISTICS
// ======================================

export const getMechanicReviewStatsThunk = createAsyncThunk(
  "mechanicDashboard/getReviewStats",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/review-statistics", {
        withCredentials: true,
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch review statistics",
      );
    }
  },
);

// ======================================
// 4. GET RECENT REVIEWS
// ======================================

export const getRecentMechanicReviewsThunk = createAsyncThunk(
  "mechanicDashboard/getRecentReviews",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/recent-reviews", {
        withCredentials: true,
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch recent reviews",
      );
    }
  },
);

// ======================================
// 5. GET LAST 1 MONTH EARNINGS
// ======================================

export const getMechanicOneMonthEarningsThunk = createAsyncThunk(
  "mechanicDashboard/getOneMonthEarnings",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/earnings/last-one-month", {
        withCredentials: true,
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch one month earnings",
      );
    }
  },
);

// ======================================
// 6. GET LAST 12 MONTHS EARNINGS
// ======================================

export const getMechanicTwelveMonthEarningsThunk = createAsyncThunk(
  "mechanicDashboard/getTwelveMonthEarnings",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/earnings/last-twelve-months", {
        withCredentials: true,
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch twelve months earnings",
      );
    }
  },
);
