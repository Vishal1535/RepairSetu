
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  AlertTriangle,
  X,
  Trash2,
  Loader2,
  Star,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  closeDeleteReviewPopup,
  clearReviewMessages,
} from "../../../Store/Review/ReviewSlice.js";

import {
  deleteMechanicReviewThunk,
} from "../../../Store/Review/ReviewApi.js";

export const DeleteReviewPop = () => {
  const dispatch = useDispatch();

  const {
    selectedBookingId,
    selectedReview,
    actionLoading,
  } = useSelector((state) => state.reviewReducer);

  // ======================================
  // CLOSE POPUP
  // ======================================

  const handleClose = () => {
    if (actionLoading) return;

    dispatch(clearReviewMessages());
    dispatch(closeDeleteReviewPopup());
  };

  // ======================================
  // DELETE REVIEW
  // ======================================

  const handleDeleteReview = async () => {
    if (actionLoading) return;

    if (!selectedBookingId) {
      toast.error("Booking ID not found");
      return;
    }

    try {
      const response = await dispatch(
        deleteMechanicReviewThunk(selectedBookingId)
      ).unwrap();

      toast.success(
        response?.message || "Review deleted successfully!"
      );

      dispatch(clearReviewMessages());
      dispatch(closeDeleteReviewPopup());

    } catch (error) {
      toast.error(
        error?.message ||
        error?.error ||
        (typeof error === "string" ? error : null) ||
        "Unable to delete review"
      );
    }
  };

  // ======================================
  // ENTER KEY CONFIRM
  // ======================================

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !actionLoading) {
      e.preventDefault();
      handleDeleteReview();
    }
  };

  // ======================================
  // POPUP UI
  // ======================================

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-6"
      onClick={handleClose}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-lg font-bold text-slate-800">
            Delete Review
          </h2>

          <button
            type="button"
            onClick={handleClose}
            disabled={actionLoading}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTENT */}

        <div className="p-6">

          {/* WARNING ICON */}

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertTriangle size={32} />
          </div>

          <h3 className="mt-4 text-center text-xl font-bold text-slate-800">
            Are you sure?
          </h3>

          <p className="mt-2 text-center text-sm leading-6 text-slate-500">
            Do you really want to delete your review? This action cannot be
            undone.
          </p>

          {/* REVIEW DETAILS */}

          {selectedReview && (
            <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={17}
                      fill={
                        index < Number(selectedReview?.rating)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}

                  <span className="ml-1 text-sm font-bold text-slate-700">
                    {selectedReview?.rating}/5
                  </span>
                </div>

                <span className="text-xs font-semibold text-slate-500">
                  Your Review
                </span>
              </div>

              <p className="mt-3 break-words text-sm leading-6 text-slate-600">
                {selectedReview?.comment}
              </p>
            </div>
          )}

          {/* BOOKING ID */}

          <div className="mt-4 rounded-lg bg-slate-50 p-3">
            <p className="text-xs font-medium text-slate-500">
              Booking ID
            </p>

            <p className="mt-1 break-all text-sm font-semibold text-slate-700">
              {selectedBookingId}
            </p>
          </div>

          {/* ACTION BUTTONS */}

          <div className="mt-6 flex gap-3">

            <button
              type="button"
              onClick={handleClose}
              disabled={actionLoading}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleDeleteReview}
              disabled={actionLoading || !selectedBookingId}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {actionLoading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 size={17} />
                  Delete Review
                </>
              )}
            </button>

          </div>

          <p className="mt-4 text-center text-xs text-slate-400">
            Press Enter to confirm deletion
          </p>

        </div>
      </div>
    </div>
  );
};
