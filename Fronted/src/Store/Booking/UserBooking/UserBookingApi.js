import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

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
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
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
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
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
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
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
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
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
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
