import { createSlice } from "@reduxjs/toolkit";

import {
  addMechanicReviewThunk,
  updateMechanicReviewThunk,
  deleteMechanicReviewThunk,
} from "./ReviewApi.js";

// ======================================
// INITIAL STATE
// ======================================

const initialState = {
  review: null,

  loading: false,
  actionLoading: false,

  error: null,
  success: null,

  // REVIEW POPUPS
  isAddReviewPopupOpen: false,
  isEditReviewPopupOpen: false,
  isDeleteReviewPopupOpen: false,

  // SELECTED REVIEW
  selectedReview: null,
  selectedBookingId: null,
};

// ======================================
// REVIEW SLICE
// ======================================

const reviewSlice = createSlice({
  name: "review",

  initialState,

  reducers: {
    // SET REVIEW
    setReview: (state, action) => {
      state.review = action.payload;
    },

    // ADD REVIEW POPUP
    openAddReviewPopup: (state, action) => {
      state.isAddReviewPopupOpen = true;
      state.selectedBookingId = action.payload;
      state.error = null;
    },

    closeAddReviewPopup: (state) => {
      state.isAddReviewPopupOpen = false;
      state.selectedBookingId = null;
    },

    // EDIT REVIEW POPUP
    openEditReviewPopup: (state, action) => {
      state.isEditReviewPopupOpen = true;
      state.isDeleteReviewPopupOpen = false;

      state.selectedReview = action.payload.review;
      state.selectedBookingId = action.payload.bookingId;
      state.error = null;
    },

    closeEditReviewPopup: (state) => {
      state.isEditReviewPopupOpen = false;
      state.selectedReview = null;
      state.selectedBookingId = null;
    },

    // DELETE REVIEW POPUP
    openDeleteReviewPopup: (state, action) => {
      state.isDeleteReviewPopupOpen = true;
      state.isEditReviewPopupOpen = false;

      state.selectedReview = action.payload.review;
      state.selectedBookingId = action.payload.bookingId;
      state.error = null;
    },

    closeDeleteReviewPopup: (state) => {
      state.isDeleteReviewPopupOpen = false;
      state.selectedReview = null;
      state.selectedBookingId = null;
    },

    // CLOSE ALL POPUPS
    closeAllReviewPopups: (state) => {
      state.isAddReviewPopupOpen = false;
      state.isEditReviewPopupOpen = false;
      state.isDeleteReviewPopupOpen = false;

      state.selectedReview = null;
      state.selectedBookingId = null;
    },

    // CLEAR ERROR
    clearReviewError: (state) => {
      state.error = null;
    },

    // CLEAR SUCCESS
    clearReviewSuccess: (state) => {
      state.success = null;
    },

    // CLEAR MESSAGES
    clearReviewMessages: (state) => {
      state.error = null;
      state.success = null;
    },

    // CLEAR REVIEW STATE
    clearReviewState: (state) => {
      state.review = null;

      state.loading = false;
      state.actionLoading = false;

      state.error = null;
      state.success = null;

      state.isAddReviewPopupOpen = false;
      state.isEditReviewPopupOpen = false;
      state.isDeleteReviewPopupOpen = false;

      state.selectedReview = null;
      state.selectedBookingId = null;
    },
  },

  // ======================================
  // EXTRA REDUCERS
  // ======================================

  extraReducers: (builder) => {
    builder

      // ======================================
      // ADD REVIEW
      // ======================================

      .addCase(addMechanicReviewThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(addMechanicReviewThunk.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.review = action.payload?.review || action.payload;

        state.success = action.payload?.message || "Review added successfully";

        state.isAddReviewPopupOpen = false;
        state.selectedBookingId = null;
      })

      .addCase(addMechanicReviewThunk.rejected, (state, action) => {
        state.actionLoading = false;

        state.error = action.payload?.message || "Review adding failed";
      })

      // ======================================
      // UPDATE REVIEW
      // ======================================

      .addCase(updateMechanicReviewThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(updateMechanicReviewThunk.fulfilled, (state, action) => {
        state.actionLoading = false;

        state.review = action.payload?.review || action.payload;

        state.success =
          action.payload?.message || "Review updated successfully";

        state.isEditReviewPopupOpen = false;
        state.selectedReview = null;
        state.selectedBookingId = null;
      })

      .addCase(updateMechanicReviewThunk.rejected, (state, action) => {
        state.actionLoading = false;

        state.error = action.payload?.message || "Review update failed";
      })

      // ======================================
      // DELETE REVIEW
      // ======================================

      .addCase(deleteMechanicReviewThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })

      .addCase(deleteMechanicReviewThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.review = null;

        state.success =
          action.payload?.message || "Review deleted successfully";

        state.isDeleteReviewPopupOpen = false;
        state.selectedReview = null;
        state.selectedBookingId = null;
      })

      .addCase(deleteMechanicReviewThunk.rejected, (state, action) => {
        state.actionLoading = false;

        state.error = action.payload?.message || "Review deletion failed";
      });
  },
});

// ======================================
// EXPORT REDUX ACTIONS
// ======================================

export const {
  setReview,

  openAddReviewPopup,
  closeAddReviewPopup,

  openEditReviewPopup,
  closeEditReviewPopup,

  openDeleteReviewPopup,
  closeDeleteReviewPopup,

  closeAllReviewPopups,

  clearReviewError,
  clearReviewSuccess,
  clearReviewMessages,

  clearReviewState,
} = reviewSlice.actions;

// ======================================
// EXPORT REDUCER
// ======================================

const reviewReducer = reviewSlice.reducer;

export default reviewReducer;
