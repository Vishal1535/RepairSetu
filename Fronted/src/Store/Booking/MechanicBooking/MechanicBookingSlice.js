import { createSlice } from "@reduxjs/toolkit";

import {
  getIncomingBookingsThunk,
  getMyBookingsThunk,
  getBookingDetailsThunk,
  acceptBookingThunk,
  acceptUserOfferThunk,
  rejectBookingThunk,
  updateBookingStatusThunk,
} from "./MechanicBookingApi";

const initialState = {
  incomingBookings: [],
  myBookings: [],
  booking: null,

  loading: false,
  actionLoading: false,

  error: null,
  success: null,

  // Reject booking popup
  isRejectBookingPopupOpen: false,
  selectedBookingId: null,
};

const mechanicBookingSlice = createSlice({
  name: "mechanicBooking",
  initialState,

  reducers: {
    // Open reject popup
    openRejectBookingPopup: (state, action) => {
      state.isRejectBookingPopupOpen = true;
      state.selectedBookingId = action.payload;
    },

    // Close reject popup
    closeRejectBookingPopup: (state) => {
      state.isRejectBookingPopupOpen = false;
      state.selectedBookingId = null;
    },

    // Clear success and error messages
    clearMechanicBookingMessages: (state) => {
      state.error = null;
      state.success = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // GET INCOMING BOOKINGS
      .addCase(getIncomingBookingsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getIncomingBookingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.incomingBookings = action.payload.bookings || [];
      })
      .addCase(getIncomingBookingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Failed to fetch incoming bookings";
      })

      // GET MY BOOKINGS
      .addCase(getMyBookingsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyBookingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.myBookings = action.payload.bookings || [];
      })
      .addCase(getMyBookingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch my bookings";
      })

      // GET BOOKING DETAILS
      .addCase(getBookingDetailsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBookingDetailsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.booking = action.payload.booking || action.payload;
      })
      .addCase(getBookingDetailsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Failed to fetch booking details";
      })

      // SEND MECHANIC COUNTER OFFER
      .addCase(acceptBookingThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(acceptBookingThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success =
          action.payload.message || "Counter offer sent successfully";

        const bookingId = action.meta.arg.bookingId;
        const updatedBooking = action.payload.booking || action.payload.data;

        if (updatedBooking?._id) {
          state.incomingBookings = state.incomingBookings.filter(
            (item) => item._id !== bookingId,
          );

          const exists = state.myBookings.some(
            (item) => item._id === updatedBooking._id,
          );

          if (exists) {
            state.myBookings = state.myBookings.map((item) =>
              item._id === updatedBooking._id ? updatedBooking : item,
            );
          } else {
            state.myBookings.unshift(updatedBooking);
          }

          if (state.booking?._id === updatedBooking._id) {
            state.booking = updatedBooking;
          }
        }
      })
      .addCase(acceptBookingThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || "Failed to send counter offer";
      })

      // ACCEPT USER'S INITIAL OFFER
      .addCase(acceptUserOfferThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(acceptUserOfferThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success =
          action.payload.message || "User offer accepted successfully";

        const bookingId = action.meta.arg;
        const updatedBooking = action.payload.booking || action.payload.data;

        state.incomingBookings = state.incomingBookings.filter(
          (item) => item._id !== bookingId,
        );

        if (updatedBooking?._id) {
          const exists = state.myBookings.some(
            (item) => item._id === updatedBooking._id,
          );

          if (exists) {
            state.myBookings = state.myBookings.map((item) =>
              item._id === updatedBooking._id ? updatedBooking : item,
            );
          } else {
            state.myBookings.unshift(updatedBooking);
          }

          if (state.booking?._id === updatedBooking._id) {
            state.booking = updatedBooking;
          }
        }
      })
      .addCase(acceptUserOfferThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message || "Failed to accept user's offer";
      })

      // REJECT BOOKING
      .addCase(rejectBookingThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(rejectBookingThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success =
          action.payload.message || "Booking rejected successfully";

        const bookingId = action.meta.arg;

        state.incomingBookings = state.incomingBookings.filter(
          (item) => item._id !== bookingId,
        );

        state.isRejectBookingPopupOpen = false;
        state.selectedBookingId = null;
      })
      .addCase(rejectBookingThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || "Failed to reject booking";
      })

      // UPDATE BOOKING STATUS
      .addCase(updateBookingStatusThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(updateBookingStatusThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success =
          action.payload.message || "Booking status updated successfully";

        const updatedBooking = action.payload.booking || action.payload.data;

        if (updatedBooking?._id) {
          state.myBookings = state.myBookings.map((item) =>
            item._id === updatedBooking._id ? updatedBooking : item,
          );

          if (state.booking?._id === updatedBooking._id) {
            state.booking = updatedBooking;
          }
        }
      })
      .addCase(updateBookingStatusThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error =
          action.payload?.message || "Failed to update booking status";
      });
  },
});

export const {
  openRejectBookingPopup,
  closeRejectBookingPopup,
  clearMechanicBookingMessages,
} = mechanicBookingSlice.actions;

const mechanicBookingReducer = mechanicBookingSlice.reducer;

export default mechanicBookingReducer;
