import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosInstance";

// GET ALL NEARBY MECHANICS
export const getNearbyMechanicsThunks = createAsyncThunk(
  "mechanic/getNearbyMechanics",
  async ({ latitude, longitude }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/nearby", {
        latitude,
        longitude,
        radius: 3000,
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Nearby mechanics fetch failed",
      );
    }
  },
);

// GET MECHANIC DETAILS
export const GetNearbyMechanicDetailsThunk = createAsyncThunk(
  "getNearbyMechanicDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/mechanic-detail/${id}`);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// GET NEARBY MECHANICS BY SELECTED SERVICE
export const getNearbyMechanicsByServiceThunk = createAsyncThunk(
  "mechanic/getNearbyMechanicsByService",
  async ({ latitude, longitude, service }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/nearby-by-service", {
        latitude,
        longitude,
        service,
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Service mechanics fetch failed",
      );
    }
  },
);

// SEARCH NEARBY MECHANICS

export const searchNearbyMechanicsThunk = createAsyncThunk(
  "mechanic/searchNearbyMechanics",
  async ({ latitude, longitude, search }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/search-nearby",
        {
          latitude,
          longitude,
        },
        {
          params: { search },
        },
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Mechanic search failed",
      );
    }
  },
);
