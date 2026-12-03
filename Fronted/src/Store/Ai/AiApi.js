
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosInstance";

// Analyze Problem using Groq AI
export const analyzeProblemThunk = createAsyncThunk(
  "ai/analyzeProblem",
  async (problemData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/analyze-problem",
        problemData
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to analyse your problem"
      );
    }
  }
);
