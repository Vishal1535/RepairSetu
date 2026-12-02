import mongoose from "mongoose";

import ReviewModel from "../Model/ReviewModel.js";
import BookingModel from "../../Booking/Model/BookingModel.js";
import MechanicModel from "../../Mechanic/Model/MechanicModel.js";

// ======================================
// UPDATE MECHANIC RATING SUMMARY
// ======================================

const updateMechanicRating = async (mechanicId) => {
  const ratingData = await ReviewModel.aggregate([
    {
      $match: {
        mechanic: new mongoose.Types.ObjectId(mechanicId),
      },
    },
    {
      $group: {
        _id: null,
        averageRating: { $avg: "$rating" },
        totalReviews: { $sum: 1 },
      },
    },
  ]);

  const averageRating = Number((ratingData[0]?.averageRating || 0).toFixed(1));

  const totalReviews = ratingData[0]?.totalReviews || 0;

  await MechanicModel.findByIdAndUpdate(mechanicId, {
    $set: {
      rating: averageRating,
      totalReviews,
    },
  });

  return {
    averageRating,
    totalReviews,
  };
};

// ======================================
// ADD MECHANIC REVIEW
// ======================================

export const addMechanicReview = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { rating, comment } = req.body;

    // VALIDATE BOOKING ID

    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    // VALIDATE RATING

    const numericRating = Number(rating);

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // VALIDATE COMMENT

    if (
      typeof comment !== "string" ||
      !comment.trim() ||
      comment.trim().length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid comment is required",
      });
    }

    // FIND BOOKING
    // ALL BOOKING STATUSES ARE ALLOWED

    const booking = await BookingModel.findOne({
      _id: bookingId,
      user: req.id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // CHECK EXISTING REVIEW

    const existingReview = await ReviewModel.findOne({
      booking: booking._id,
    });

    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this booking",
      });
    }

    // CREATE REVIEW

    const newReview = await ReviewModel.create({
      mechanic: booking.mechanic,
      user: req.id,
      booking: booking._id,
      rating: numericRating,
      comment: comment.trim(),
    });

    // UPDATE MECHANIC RATING

    const updatedRating = await updateMechanicRating(booking.mechanic);

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review: newReview,
      data: updatedRating,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this booking",
      });
    }

    console.error("Add Mechanic Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ======================================
// UPDATE MECHANIC REVIEW
// ======================================

export const updateMechanicReview = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { rating, comment } = req.body;

    // VALIDATE BOOKING ID

    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    // VALIDATE RATING

    const numericRating = Number(rating);

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // VALIDATE COMMENT

    if (
      typeof comment !== "string" ||
      !comment.trim() ||
      comment.trim().length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid comment is required",
      });
    }

    // FIND USER REVIEW

    const review = await ReviewModel.findOne({
      booking: bookingId,
      user: req.id,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Your review was not found",
      });
    }

    // UPDATE REVIEW

    review.rating = numericRating;
    review.comment = comment.trim();

    await review.save();

    // UPDATE MECHANIC RATING

    const updatedRating = await updateMechanicRating(review.mechanic);

    return res.status(200).json({
      success: true,
      message: "Review updated successfully",
      review,
      data: updatedRating,
    });
  } catch (error) {
    console.error("Update Mechanic Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ======================================
// DELETE MECHANIC REVIEW
// ======================================

export const deleteMechanicReview = async (req, res) => {
  try {
    const { bookingId } = req.params;

    // VALIDATE BOOKING ID

    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    // FIND USER REVIEW

    const review = await ReviewModel.findOne({
      booking: bookingId,
      user: req.id,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Your review was not found",
      });
    }

    // STORE MECHANIC ID

    const mechanicId = review.mechanic;

    // DELETE REVIEW

    await review.deleteOne();

    // UPDATE MECHANIC RATING

    const updatedRating = await updateMechanicRating(mechanicId);

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
      data: updatedRating,
    });
  } catch (error) {
    console.error("Delete Mechanic Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
