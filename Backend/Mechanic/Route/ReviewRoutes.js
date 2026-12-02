import express from "express";

import {
  addMechanicReview,
  updateMechanicReview,
  deleteMechanicReview,
} from "../Controller/ReviewController.js";

import { isAuthorized } from "../../middleware/isAuthorized.js";

const ReviewRoutes = express.Router();

// All review routes require login
ReviewRoutes.use(isAuthorized);

// Add new review
ReviewRoutes.post("/review/mechanic/:bookingId", addMechanicReview);

// Update existing review
ReviewRoutes.put("/review/mechanic/:bookingId", updateMechanicReview);

// Delete existing review
ReviewRoutes.delete("/review/mechanic/:bookingId", deleteMechanicReview);

export default ReviewRoutes;
