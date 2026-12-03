import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// 1. Admin Dashboard
export const getAdminDashboardAdminThunks = createAsyncThunk(
  "admin/getDashboard",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/admin/dashboard");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch dashboard",
      );
    }
  },
);

// 2. Get All Users
export const getAllUsersAdminThunks = createAsyncThunk(
  "admin/getAllUsers",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/admin/users", { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch users",
      );
    }
  },
);

// 3. Update User Status
export const updateUserStatusAdminThunks = createAsyncThunk(
  "admin/updateUserStatus",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/api/admin/user-status/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to update user status",
      );
    }
  },
);

// 4. Get All Mechanics
export const getAllMechanicsAdminThunks = createAsyncThunk(
  "admin/getAllMechanics",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/admin/mechanics", {
        params,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch mechanics",
      );
    }
  },
);

// 5. Update Mechanic Status
export const updateMechanicStatusAdminThunks = createAsyncThunk(
  "admin/updateMechanicStatus",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/api/admin/mechanic-status/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to update mechanic status",
      );
    }
  },
);

// 6. Get All Bookings
export const getAllBookingsAdminThunks = createAsyncThunk(
  "admin/getAllBookings",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/admin/bookings", {
        params,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch bookings",
      );
    }
  },
);

// 7. Get Single Booking Details
export const getBookingDetailsAdminThunks = createAsyncThunk(
  "admin/getBookingDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/api/admin/booking/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch booking details",
      );
    }
  },
);
