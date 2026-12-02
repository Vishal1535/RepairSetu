import { createSlice } from "@reduxjs/toolkit";

import {
  getMechanicDashboardStatusThunk,
  getMechanicBookingStatsThunk,
  getMechanicReviewStatsThunk,
  getRecentMechanicReviewsThunk,
  getMechanicOneMonthEarningsThunk,
  getMechanicTwelveMonthEarningsThunk,
} from "./MechanicDashBoardApi";

const initialState = {
  dashboardStatus: null,
  bookingStats: null,
  reviewStats: null,
  recentReviews: [],

  oneMonthEarnings: null,
  twelveMonthEarnings: null,

  loading: false,

  dashboardStatusLoading: false,
  bookingStatsLoading: false,
  reviewStatsLoading: false,
  recentReviewsLoading: false,
  oneMonthEarningsLoading: false,
  twelveMonthEarningsLoading: false,

  error: null,
  success: null,
};

const mechanicDashboardSlice = createSlice({
  name: "mechanicDashboard",
  initialState,

  reducers: {
    clearMechanicDashboardMessages: (state) => {
      state.error = null;
      state.success = null;
    },

    resetMechanicDashboard: () => initialState,
  },

  extraReducers: (builder) => {
    // ======================================
    // DASHBOARD STATUS
    // ======================================

    builder
      .addCase(getMechanicDashboardStatusThunk.pending, (state) => {
        state.dashboardStatusLoading = true;
        state.error = null;
      })
      .addCase(getMechanicDashboardStatusThunk.fulfilled, (state, action) => {
        state.dashboardStatusLoading = false;

        const result = action.payload.data ?? action.payload;

        state.dashboardStatus = result.stats ?? {};
        state.success = action.payload.message || null;
      })
      .addCase(getMechanicDashboardStatusThunk.rejected, (state, action) => {
        state.dashboardStatusLoading = false;
        state.error = action.payload;
      });

    // ======================================
    // BOOKING STATISTICS
    // ======================================

    builder
      .addCase(getMechanicBookingStatsThunk.pending, (state) => {
        state.bookingStatsLoading = true;
        state.error = null;
      })
      .addCase(getMechanicBookingStatsThunk.fulfilled, (state, action) => {
        state.bookingStatsLoading = false;

        const result = action.payload.data ?? action.payload;

        state.bookingStats = result.stats ?? {};
        state.success = action.payload.message || null;
      })
      .addCase(getMechanicBookingStatsThunk.rejected, (state, action) => {
        state.bookingStatsLoading = false;
        state.error = action.payload;
      });

    // ======================================
    // REVIEW STATISTICS
    // ======================================

    builder
      .addCase(getMechanicReviewStatsThunk.pending, (state) => {
        state.reviewStatsLoading = true;
        state.error = null;
      })
      .addCase(getMechanicReviewStatsThunk.fulfilled, (state, action) => {
        state.reviewStatsLoading = false;

        const result = action.payload.data ?? action.payload;

        state.reviewStats = result.stats ?? {};
        state.success = action.payload.message || null;
      })
      .addCase(getMechanicReviewStatsThunk.rejected, (state, action) => {
        state.reviewStatsLoading = false;
        state.error = action.payload;
      });

    // ======================================
    // RECENT REVIEWS
    // ======================================

    builder
      .addCase(getRecentMechanicReviewsThunk.pending, (state) => {
        state.recentReviewsLoading = true;
        state.error = null;
      })
      .addCase(getRecentMechanicReviewsThunk.fulfilled, (state, action) => {
        state.recentReviewsLoading = false;

        const result = action.payload.data ?? action.payload;

        state.recentReviews = result.reviews || [];
        state.success = action.payload.message || null;
      })
      .addCase(getRecentMechanicReviewsThunk.rejected, (state, action) => {
        state.recentReviewsLoading = false;
        state.error = action.payload;
      });

    // ======================================
    // ONE MONTH EARNINGS
    // ======================================

    builder
      .addCase(getMechanicOneMonthEarningsThunk.pending, (state) => {
        state.oneMonthEarningsLoading = true;
        state.error = null;
      })
      .addCase(getMechanicOneMonthEarningsThunk.fulfilled, (state, action) => {
        state.oneMonthEarningsLoading = false;

        const result = action.payload.data ?? action.payload;

        state.oneMonthEarnings = result.earnings ?? {};
        state.success = action.payload.message || null;
      })
      .addCase(getMechanicOneMonthEarningsThunk.rejected, (state, action) => {
        state.oneMonthEarningsLoading = false;
        state.error = action.payload;
      });

    // ======================================
    // TWELVE MONTH EARNINGS
    // ======================================

    builder
      .addCase(getMechanicTwelveMonthEarningsThunk.pending, (state) => {
        state.twelveMonthEarningsLoading = true;
        state.error = null;
      })
      .addCase(
        getMechanicTwelveMonthEarningsThunk.fulfilled,
        (state, action) => {
          state.twelveMonthEarningsLoading = false;

          const result = action.payload.data ?? action.payload;

          state.twelveMonthEarnings = {
            ...(result.earnings || {}),
            monthlyEarnings: result.monthlyEarnings || [],
          };

          state.success = action.payload.message || null;
        },
      )
      .addCase(
        getMechanicTwelveMonthEarningsThunk.rejected,
        (state, action) => {
          state.twelveMonthEarningsLoading = false;
          state.error = action.payload;
        },
      );
  },
});

export const { clearMechanicDashboardMessages, resetMechanicDashboard } =
  mechanicDashboardSlice.actions;

const mechanicDashboardReducer = mechanicDashboardSlice.reducer;

export default mechanicDashboardReducer;
