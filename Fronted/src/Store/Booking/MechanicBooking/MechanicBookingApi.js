import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// Get all incoming pending bookings
export const getIncomingBookingsThunk = createAsyncThunk(
  "mechanicBooking/getIncomingBookings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/mechanic/Booking/incoming");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Get mechanic's all bookings
export const getMyBookingsThunk = createAsyncThunk(
  "mechanicBooking/getMyBookings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/mechanic/Booking/my-bookings");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Get booking details
export const getBookingDetailsThunk = createAsyncThunk(
  "mechanicBooking/getBookingDetails",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/mechanic/Booking/${bookingId}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Send mechanic's counter offer
export const acceptBookingThunk = createAsyncThunk(
  "mechanicBooking/acceptBooking",
  async ({ bookingId, price }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/mechanic/Booking/accept/${bookingId}`,
        { mechanicPrice: Number(price) },
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Accept user's initial offer directly
export const acceptUserOfferThunk = createAsyncThunk(
  "mechanicBooking/acceptUserOffer",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/mechanic/Booking/accept-user-offer/${bookingId}`,
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Reject booking
export const rejectBookingThunk = createAsyncThunk(
  "mechanicBooking/rejectBooking",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/mechanic/Booking/reject/${bookingId}`,
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Update booking status
export const updateBookingStatusThunk = createAsyncThunk(
  "mechanicBooking/updateBookingStatus",
  async ({ bookingId, status }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/mechanic/Booking/status/${bookingId}`,
        { status },
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: error.message || "Unable to update booking status",
        },
      );
    }
  },
);
