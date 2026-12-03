import { createSlice } from "@reduxjs/toolkit";

import {
  getAdminDashboardAdminThunks,
  getAllUsersAdminThunks,
  updateUserStatusAdminThunks,
  getAllMechanicsAdminThunks,
  updateMechanicStatusAdminThunks,
  getAllBookingsAdminThunks,
  getBookingDetailsAdminThunks,
} from "./AdminDashBoardApi.js";

const initialState = {
  dashboard: null,

  users: [],
  usersPagination: null,

  mechanics: [],
  mechanicsPagination: null,

  bookings: [],
  bookingsPagination: null,

  bookingDetails: null,

  loading: false,
  error: null,

  // Individual loading states
  dashboardLoading: false,
  usersLoading: false,
  mechanicsLoading: false,
  bookingsLoading: false,
  bookingDetailsLoading: false,

  updatingUserStatus: false,
  updatingMechanicStatus: false,
};

const AdminDashBoardSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },

    clearBookingDetails: (state) => {
      state.bookingDetails = null;
    },
  },

  extraReducers: (builder) => {
    // 1. Admin Dashboard
    builder
      .addCase(getAdminDashboardAdminThunks.pending, (state) => {
        state.dashboardLoading = true;
        state.error = null;
      })
      .addCase(getAdminDashboardAdminThunks.fulfilled, (state, action) => {
        state.dashboardLoading = false;
        state.dashboard = action.payload;
      })
      .addCase(getAdminDashboardAdminThunks.rejected, (state, action) => {
        state.dashboardLoading = false;
        state.error = action.payload;
      });

    // 2. Get All Users
    builder
      .addCase(getAllUsersAdminThunks.pending, (state) => {
        state.usersLoading = true;
        state.error = null;
      })
      .addCase(getAllUsersAdminThunks.fulfilled, (state, action) => {
        state.usersLoading = false;
        state.users = action.payload.users || [];
        state.usersPagination = action.payload.pagination || null;
      })
      .addCase(getAllUsersAdminThunks.rejected, (state, action) => {
        state.usersLoading = false;
        state.error = action.payload;
      });

    // 3. Update User Status
    builder
      .addCase(updateUserStatusAdminThunks.pending, (state) => {
        state.updatingUserStatus = true;
        state.error = null;
      })
      .addCase(updateUserStatusAdminThunks.fulfilled, (state, action) => {
        state.updatingUserStatus = false;
      })
      .addCase(updateUserStatusAdminThunks.rejected, (state, action) => {
        state.updatingUserStatus = false;
        state.error = action.payload;
      });

    // 4. Get All Mechanics
    builder
      .addCase(getAllMechanicsAdminThunks.pending, (state) => {
        state.mechanicsLoading = true;
        state.error = null;
      })
      .addCase(getAllMechanicsAdminThunks.fulfilled, (state, action) => {
        state.mechanicsLoading = false;
        state.mechanics = action.payload.mechanics || [];
        state.mechanicsPagination = action.payload.pagination || null;
      })
      .addCase(getAllMechanicsAdminThunks.rejected, (state, action) => {
        state.mechanicsLoading = false;
        state.error = action.payload;
      });

    // 5. Update Mechanic Status
    builder
      .addCase(updateMechanicStatusAdminThunks.pending, (state) => {
        state.updatingMechanicStatus = true;
        state.error = null;
      })
      .addCase(updateMechanicStatusAdminThunks.fulfilled, (state, action) => {
        state.updatingMechanicStatus = false;
      })
      .addCase(updateMechanicStatusAdminThunks.rejected, (state, action) => {
        state.updatingMechanicStatus = false;
        state.error = action.payload;
      });

    // 6. Get All Bookings
    builder
      .addCase(getAllBookingsAdminThunks.pending, (state) => {
        state.bookingsLoading = true;
        state.error = null;
      })
      .addCase(getAllBookingsAdminThunks.fulfilled, (state, action) => {
        state.bookingsLoading = false;
        state.bookings = action.payload.bookings || [];
        state.bookingsPagination = action.payload.pagination || null;
      })
      .addCase(getAllBookingsAdminThunks.rejected, (state, action) => {
        state.bookingsLoading = false;
        state.error = action.payload;
      });

    // 7. Get Single Booking Details
    builder
      .addCase(getBookingDetailsAdminThunks.pending, (state) => {
        state.bookingDetailsLoading = true;
        state.error = null;
      })
      .addCase(getBookingDetailsAdminThunks.fulfilled, (state, action) => {
        state.bookingDetailsLoading = false;
        state.bookingDetails = action.payload.booking || action.payload;
      })
      .addCase(getBookingDetailsAdminThunks.rejected, (state, action) => {
        state.bookingDetailsLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdminError, clearBookingDetails } =
  AdminDashBoardSlice.actions;
const AdminDashBoardReducer=AdminDashBoardSlice.reducer;
export default AdminDashBoardReducer
