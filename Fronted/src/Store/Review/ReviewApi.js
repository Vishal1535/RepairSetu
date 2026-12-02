import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosInstance";

// ======================================
// ADD MECHANIC REVIEW
// ======================================

export const addMechanicReviewThunk = createAsyncThunk(
  "review/addMechanicReview",
  async ({ bookingId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `/review/mechanic/${bookingId}`,
        reviewData,
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// ======================================
// UPDATE MECHANIC REVIEW
// ======================================

export const updateMechanicReviewThunk = createAsyncThunk(
  "review/updateMechanicReview",
  async ({ bookingId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/review/mechanic/${bookingId}`,
        reviewData,
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// ======================================
// DELETE MECHANIC REVIEW
// ======================================

export const deleteMechanicReviewThunk = createAsyncThunk(
  "review/deleteMechanicReview",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `/review/mechanic/${bookingId}`,
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
