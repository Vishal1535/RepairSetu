import { createSlice } from "@reduxjs/toolkit";

import {
  getNearbyMechanicsThunks,
  GetNearbyMechanicDetailsThunk,
  getNearbyMechanicsByServiceThunk,
  searchNearbyMechanicsThunk,
} from "./MechanicApi";

const mechanicSlice = createSlice({
  name: "mechanic",

  initialState: {
    mechanics: [],
    count: 0,

    mechanicDetails: null,
    detailsLoading: false,
    detailsError: null,

    // Selected service
    serviceMechanics: [],
    serviceCount: 0,
    serviceLoading: false,
    serviceError: null,

    // Search mechanics
    searchMechanics: [],
    searchCount: 0,
    searchLoading: false,
    searchError: null,

    loading: false,
    error: null,
  },

  reducers: {
    clearNearbyMechanics: (state) => {
      state.mechanics = [];
      state.count = 0;
      state.error = null;
    },

    clearMechanicDetails: (state) => {
      state.mechanicDetails = null;
      state.detailsError = null;
    },

    clearServiceMechanics: (state) => {
      state.serviceMechanics = [];
      state.serviceCount = 0;
      state.serviceError = null;
    },

    clearSearchMechanics: (state) => {
      state.searchMechanics = [];
      state.searchCount = 0;
      state.searchError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // GET NEARBY MECHANICS
      .addCase(getNearbyMechanicsThunks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getNearbyMechanicsThunks.fulfilled, (state, action) => {
        state.loading = false;
        state.mechanics = action.payload.mechanics || [];
        state.count = action.payload.count || 0;
      })

      .addCase(getNearbyMechanicsThunks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Nearby mechanics fetch failed";
      })

      // GET MECHANIC DETAILS
      .addCase(GetNearbyMechanicDetailsThunk.pending, (state) => {
        state.detailsLoading = true;
        state.detailsError = null;
        state.mechanicDetails = null;
      })

      .addCase(GetNearbyMechanicDetailsThunk.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.mechanicDetails = action.payload.mechanic || null;
      })

      .addCase(GetNearbyMechanicDetailsThunk.rejected, (state, action) => {
        state.detailsLoading = false;
        state.detailsError = action.payload || "Mechanic details fetch failed";
      })

      // GET MECHANICS BY SELECTED SERVICE
      .addCase(getNearbyMechanicsByServiceThunk.pending, (state) => {
        state.serviceLoading = true;
        state.serviceError = null;
      })

      .addCase(getNearbyMechanicsByServiceThunk.fulfilled, (state, action) => {
        state.serviceLoading = false;
        state.serviceMechanics = action.payload.mechanics || [];
        state.serviceCount = action.payload.count || 0;
      })

      .addCase(getNearbyMechanicsByServiceThunk.rejected, (state, action) => {
        state.serviceLoading = false;
        state.serviceError = action.payload || "Service mechanics fetch failed";
      })

      // SEARCH NEARBY MECHANICS
      .addCase(searchNearbyMechanicsThunk.pending, (state) => {
        state.searchLoading = true;
        state.searchError = null;
      })

      .addCase(searchNearbyMechanicsThunk.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchMechanics = action.payload.mechanics || [];
        state.searchCount = action.payload.count || 0;
      })

      .addCase(searchNearbyMechanicsThunk.rejected, (state, action) => {
        state.searchLoading = false;
        state.searchError = action.payload || "Mechanic search failed";
      });
  },
});

export const {
  clearNearbyMechanics,
  clearMechanicDetails,
  clearServiceMechanics,
  clearSearchMechanics,
} = mechanicSlice.actions;

const mechanicReducer = mechanicSlice.reducer;

export default mechanicReducer;
