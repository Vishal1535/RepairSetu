
import { createSlice } from "@reduxjs/toolkit";

import {
  createBookingThunk,
  getMyBookingsThunk,
  getBookingDetailsThunk,
  cancelBookingThunk,
  acceptMechanicPriceThunk,
} from "./UserBookingApi";

import {
  addMechanicReviewThunk,
  updateMechanicReviewThunk,
  deleteMechanicReviewThunk,
} from "../../Review/ReviewApi.js";

// ======================================
// INITIAL STATE
// ======================================

const initialState = {
  bookings: [],
  booking: null,

  loading: false,
  actionLoading: false,

  error: null,
  success: null,
};

// ======================================
// UPDATE BOOKING IN REDUX
// ======================================

const updateBookingInState = (state, bookingId, updater) => {
  const booking = state.bookings.find(
    (item) => item._id === bookingId
  );

  if (booking) {
    updater(booking);
  }

  if (state.booking?._id === bookingId) {
    updater(state.booking);
  }
};

// ======================================
// UPDATE MECHANIC RATING IN BOOKING
// ======================================

const updateMechanicRatingInBooking = (booking, ratingData) => {
  if (!booking?.mechanic || !ratingData) return;

  booking.mechanic.rating = ratingData.averageRating;
  booking.mechanic.totalReviews = ratingData.totalReviews;
};

// ======================================
// SLICE
// ======================================

const UserBookingSlice = createSlice({
  name: "userBooking",

  initialState,

  reducers: {
    clearBookingMessages: (state) => {
      state.error = null;
      state.success = null;
    },

    clearBookingDetails: (state) => {
      state.booking = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // =================================
      // 1. CREATE BOOKING
      // =================================

      .addCase(createBookingThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(createBookingThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success =
          action.payload?.message || "Booking created successfully!";

        const newBooking =
          action.payload?.booking || action.payload?.data;

        if (newBooking) {
          state.booking = newBooking;
          state.bookings.unshift(newBooking);
        }
      })

      .addCase(createBookingThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message || "Booking creation failed!";
      })

      // =================================
      // 2. GET MY BOOKINGS
      // =================================

      .addCase(getMyBookingsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getMyBookingsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.bookings =
          action.payload?.bookings ||
          action.payload?.data ||
          [];
      })

      .addCase(getMyBookingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Failed to fetch bookings!";
      })

      // =================================
      // 3. GET SINGLE BOOKING DETAILS
      // =================================

      .addCase(getBookingDetailsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getBookingDetailsThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.booking =
          action.payload?.booking ||
          action.payload?.data ||
          null;
      })

      .addCase(getBookingDetailsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          "Failed to fetch booking details!";
      })

      // =================================
      // 4. CANCEL BOOKING
      // =================================

      .addCase(cancelBookingThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(cancelBookingThunk.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.success =
          action.payload?.message ||
          "Booking cancelled successfully!";

        const updatedBooking =
          action.payload?.booking || action.payload?.data;

        const bookingId =
          updatedBooking?._id || action.meta.arg;

        if (bookingId) {
          updateBookingInState(state, bookingId, (booking) => {
            if (updatedBooking) {
              Object.assign(booking, updatedBooking);
            } else {
              booking.status = "cancelled";
            }
          });
        }
      })

      .addCase(cancelBookingThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message ||
          "Booking cancellation failed!";
      })

      // =================================
      // 5. ACCEPT MECHANIC PRICE
      // =================================

      .addCase(acceptMechanicPriceThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(acceptMechanicPriceThunk.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.success =
          action.payload?.message ||
          "Mechanic price accepted successfully!";

        const updatedBooking =
          action.payload?.booking || action.payload?.data;

        if (updatedBooking?._id) {
          updateBookingInState(
            state,
            updatedBooking._id,
            (booking) => {
              Object.assign(booking, updatedBooking);
            }
          );
        }
      })

      .addCase(acceptMechanicPriceThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message ||
          "Failed to accept mechanic price!";
      })

      // =================================
      // 6. ADD MECHANIC REVIEW
      // =================================

      .addCase(addMechanicReviewThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(addMechanicReviewThunk.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.success =
          action.payload?.message ||
          "Review submitted successfully!";

        const bookingId = action.meta.arg.bookingId;
        const newReview = action.payload?.review;
        const ratingData = action.payload?.data;

        if (bookingId && newReview) {
          updateBookingInState(state, bookingId, (booking) => {
            booking.review = newReview;
            updateMechanicRatingInBooking(booking, ratingData);
          });
        }
      })

      .addCase(addMechanicReviewThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message ||
          "Failed to submit review!";
      })

      // =================================
      // 7. UPDATE MECHANIC REVIEW
      // =================================

      .addCase(updateMechanicReviewThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(updateMechanicReviewThunk.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.success =
          action.payload?.message ||
          "Review updated successfully!";

        const bookingId = action.meta.arg.bookingId;
        const updatedReview = action.payload?.review;
        const ratingData = action.payload?.data;

        if (bookingId && updatedReview) {
          updateBookingInState(state, bookingId, (booking) => {
            booking.review = updatedReview;
            updateMechanicRatingInBooking(booking, ratingData);
          });
        }
      })

      .addCase(updateMechanicReviewThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message ||
          "Failed to update review!";
      })

      // =================================
      // 8. DELETE MECHANIC REVIEW
      // =================================

      .addCase(deleteMechanicReviewThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(deleteMechanicReviewThunk.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.success =
          action.payload?.message ||
          "Review deleted successfully!";

        const bookingId = action.meta.arg;
        const ratingData = action.payload?.data;

        if (bookingId) {
          updateBookingInState(state, bookingId, (booking) => {
            booking.review = null;
            updateMechanicRatingInBooking(booking, ratingData);
          });
        }
      })

      .addCase(deleteMechanicReviewThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message ||
          "Failed to delete review!";
      });
  },
});

export const {
  clearBookingMessages,
  clearBookingDetails,
} = UserBookingSlice.actions;

const UserBookingReducer = UserBookingSlice.reducer;

export default UserBookingReducer;
