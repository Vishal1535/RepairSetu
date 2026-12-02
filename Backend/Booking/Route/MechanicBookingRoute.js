import express from "express";

import {
  getIncomingBookings,
  getMyBookings,
  getBookingDetails,
  acceptBooking,
  acceptUserOffer,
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

// Mechanic sends counter offer
mechanicBookingRoute.put("/mechanic/Booking/accept/:bookingId", acceptBooking);

// Mechanic directly accepts user's initial offer
mechanicBookingRoute.put(
  "/mechanic/Booking/accept-user-offer/:bookingId",
  acceptUserOffer,
);

// Reject booking
mechanicBookingRoute.put("/mechanic/Booking/reject/:bookingId", rejectBooking);

// Update booking status
mechanicBookingRoute.put(
  "/mechanic/Booking/status/:bookingId",
  updateBookingStatus,
);

// Get booking details
mechanicBookingRoute.get("/mechanic/Booking/:bookingId", getBookingDetails);

export default mechanicBookingRoute;
