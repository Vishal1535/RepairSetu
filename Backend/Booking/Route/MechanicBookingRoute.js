import express from "express";

import {
  getIncomingBookings,
  getMyBookings,
  getBookingDetails,
  acceptBooking,
  rejectBooking,
  updateBookingStatus,
} from "../Controller/MechanicBookingController.js";

import { isAuthorized } from "../../middleware/isAuthorized.js";

const mechanicBookingRoute = express.Router();

// All routes require login
mechanicBookingRoute.use(isAuthorized);

// Get all incoming pending bookings
mechanicBookingRoute.get("/mechanic/Booking/incoming", getIncomingBookings);

// Get mechanic's all bookings
mechanicBookingRoute.get("/mechanic/Booking/my-bookings", getMyBookings);

// Accept booking with mechanic's price
mechanicBookingRoute.put("/mechanic/Booking/accept/:bookingId", acceptBooking);

// Reject booking
mechanicBookingRoute.put("/mechanic/Booking/reject/:bookingId", rejectBooking);

// Update booking status (in-progress / completed)
mechanicBookingRoute.put("/mechanic/Booking/status/:bookingId", updateBookingStatus);

// Get booking details (keep this route after fixed routes)
mechanicBookingRoute.get("/mechanic/Booking/:bookingId", getBookingDetails);

export default mechanicBookingRoute;
