import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// COMMON ERROR HANDLER
const handleApiError = (error, rejectWithValue) => {
  console.error("Booking API Error:", {
    message: error.message,
    status: error.response?.status,
    response: error.response?.data,
    url: error.config?.url,
  });

  return rejectWithValue(
    error.response?.data || {
      success: false,
      message:
        error.code === "ECONNABORTED"
          ? "Request timeout. Please try again."
          : error.message || "Something went wrong",
    },
  );
};

// 1. CREATE BOOKING
export const createBookingThunk = createAsyncThunk(
  "userBooking/createBooking",
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/user/Booking/create",
        bookingData,
      );

      return response.data;
    } catch (error) {
      return handleApiError(error, rejectWithValue);
    }
  },
);

// 2. GET ALL MY BOOKINGS
export const getMyBookingsThunk = createAsyncThunk(
  "userBooking/getMyBookings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/user/Booking/my-bookings");

      return response.data;
    } catch (error) {
      return handleApiError(error, rejectWithValue);
    }
  },
);

// 3. GET SINGLE BOOKING DETAILS
export const getBookingDetailsThunk = createAsyncThunk(
  "userBooking/getBookingDetails",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/user/Booking/${bookingId}`);

      return response.data;
    } catch (error) {
      return handleApiError(error, rejectWithValue);
    }
  },
);

// 4. CANCEL BOOKING
export const cancelBookingThunk = createAsyncThunk(
  "userBooking/cancelBooking",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/user/Booking/cancel/${bookingId}`,
      );

      return response.data;
    } catch (error) {
      return handleApiError(error, rejectWithValue);
    }
  },
);

// 5. ACCEPT MECHANIC PRICE
export const acceptMechanicPriceThunk = createAsyncThunk(
  "userBooking/acceptMechanicPrice",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/user/Booking/accept-price/${bookingId}`,
      );

      return response.data;
    } catch (error) {
      return handleApiError(error, rejectWithValue);
    }
  },
);
