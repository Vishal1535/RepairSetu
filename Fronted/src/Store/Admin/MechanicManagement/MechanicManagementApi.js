import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../axiosInstance";

// CREATE MECHANIC
export const CreateMechanicThunk = createAsyncThunk(
  "createMechanic",
  async (mechanicData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/admin/mechanic/create",
        mechanicData,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// GET ALL MECHANICS
export const GetAllMechanicsThunk = createAsyncThunk(
  "getAllMechanics",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/admin/mechanic/all");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// GET MECHANIC STATS
export const GetMechanicStatsThunk = createAsyncThunk(
  "getMechanicStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/admin/mechanic/stats");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// GET MECHANIC BY ID
export const GetMechanicByIdThunk = createAsyncThunk(
  "getMechanicById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/admin/mechanic/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// UPDATE MECHANIC
export const UpdateMechanicThunk = createAsyncThunk(
  "updateMechanic",
  async ({ id, mechanicData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `/admin/mechanic/update/${id}`,
        mechanicData,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// DELETE MECHANIC
export const DeleteMechanicThunk = createAsyncThunk(
  "deleteMechanic",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `/admin/mechanic/delete/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// APPROVE MECHANIC
export const ApproveMechanicThunk = createAsyncThunk(
  "approveMechanic",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/admin/mechanic/approve/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// REJECT MECHANIC
export const RejectMechanicThunk = createAsyncThunk(
  "rejectMechanic",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/admin/mechanic/reject/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// BLOCK MECHANIC
export const BlockMechanicThunk = createAsyncThunk(
  "blockMechanic",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(`/admin/mechanic/block/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// UNBLOCK MECHANIC
export const UnblockMechanicThunk = createAsyncThunk(
  "unblockMechanic",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/admin/mechanic/unblock/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// UPDATE MECHANIC AVAILABILITY
export const UpdateMechanicAvailabilityThunk = createAsyncThunk(
  "updateMechanicAvailability",
  async ({ id, availabilityData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `/admin/mechanic/availability/${id}`,
        availabilityData,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
