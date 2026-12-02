
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Star, X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import {
  updateMechanicReviewThunk,
} from "../../../Store/Review/ReviewApi.js"

import {
  closeEditReviewPopup,
  clearReviewMessages,
} from "../../../Store/Review/ReviewSlice.js";

export const EditReviewPop = () => {
  const dispatch = useDispatch();

  const {
    selectedBookingId,
    selectedReview,
    actionLoading,
  } = useSelector((state) => state.reviewReducer);

  const [rating, setRating] = useState(selectedReview?.rating || 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState(selectedReview?.comment || "");

  // SET EXISTING REVIEW DATA
  useEffect(() => {
    setRating(selectedReview?.rating || 0);
    setComment(selectedReview?.comment || "");
  }, [selectedReview]);

  // CLEAR OLD MESSAGES
  useEffect(() => {
    dispatch(clearReviewMessages());
  }, [dispatch]);

  // CLOSE POPUP
  const handleClose = () => {
    if (actionLoading) return;

    dispatch(clearReviewMessages());
    dispatch(closeEditReviewPopup());
  };

  // UPDATE REVIEW
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (actionLoading) return;

    if (!rating) {
      toast.error("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write your review");
      return;
    }

    if (!selectedBookingId) {
      toast.error("Booking ID not found");
      return;
    }

    try {
      const response = await dispatch(
        updateMechanicReviewThunk({
          bookingId: selectedBookingId,
          reviewData: {
            rating,
            comment: comment.trim(),
          },
        })
      ).unwrap();

      // SUCCESS TOAST
      toast.success(
        response?.message || "Review updated successfully!"
      );

      dispatch(clearReviewMessages());
      dispatch(closeEditReviewPopup());

    } catch (error) {
      // ERROR TOAST
      toast.error(
        error?.message ||
        error?.error ||
        (typeof error === "string" ? error : null) ||
        "Unable to update review"
      );
    }
  };

  // ENTER KEY SUBMIT
  const handleCommentKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Edit Your Review
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your mechanic experience
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={actionLoading}
            className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6 p-6">

          {/* RATING */}
          <div className="text-center">
            <h3 className="mb-3 font-semibold text-gray-800">
              Update Your Rating
            </h3>

            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  disabled={actionLoading}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition hover:scale-110 disabled:cursor-not-allowed"
                >
                  <Star
                    size={34}
                    className={
                      star <= (hoverRating || rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>

            <p className="mt-2 text-sm font-medium text-gray-600">
              {rating === 0
                ? "Select your rating"
                : rating === 1
                ? "Poor"
                : rating === 2
                ? "Fair"
                : rating === 3
                ? "Good"
                : rating === 4
                ? "Very Good"
                : "Excellent"}
            </p>
          </div>

          {/* COMMENT */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Your Review
            </label>

            <textarea
              rows="4"
              maxLength="1000"
              value={comment}
              disabled={actionLoading}
              onChange={(e) => setComment(e.target.value)}
              onKeyDown={handleCommentKeyDown}
              placeholder="Update your experience..."
              className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 disabled:bg-gray-50"
            />

            <div className="mt-1 flex items-center justify-between">
              <p className="text-xs text-gray-400">
                Enter to submit · Shift + Enter for new line
              </p>

              <p className="text-xs text-gray-400">
                {comment.length}/1000
              </p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={actionLoading}
              className="w-1/2 rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={actionLoading}
              className="flex w-1/2 items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 font-semibold text-white transition hover:bg-pink-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {actionLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Review"
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
