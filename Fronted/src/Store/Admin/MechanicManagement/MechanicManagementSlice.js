import { createSlice } from "@reduxjs/toolkit";

import {
  CreateMechanicThunk,
  GetAllMechanicsThunk,
  GetMechanicStatsThunk,
  GetMechanicByIdThunk,
  UpdateMechanicThunk,
  DeleteMechanicThunk,
  ApproveMechanicThunk,
  RejectMechanicThunk,
  BlockMechanicThunk,
  UnblockMechanicThunk,
  UpdateMechanicAvailabilityThunk,
} from "./MechanicManagementApi";

const initialState = {
  mechanics: [],
  mechanic: null,
  stats: null,

  // Popup States
  isCreateMechanicPopupOpen: false,
  isEditMechanicPopupOpen: false,
  isDeleteMechanicPopupOpen: false,
  isApproveMechanicPopupOpen: false,
  isRejectMechanicPopupOpen: false,
  isBlockMechanicPopupOpen: false,
  isUnblockMechanicPopupOpen: false,
  isAvailabilityMechanicPopupOpen: false,

  selectedMechanic: null,

  loading: false,
  actionLoading: false,

  error: null,
  success: null,
};
const mechanicManagementSlice = createSlice({
  name: "mechanicManagement",
  initialState,

  reducers: {
    // CREATE
    openCreateMechanicPopup: (state) => {
      state.isCreateMechanicPopupOpen = true;
    },

    closeCreateMechanicPopup: (state) => {
      state.isCreateMechanicPopupOpen = false;
    },

    // EDIT
    openEditMechanicPopup: (state, action) => {
      state.isEditMechanicPopupOpen = true;
      state.selectedMechanic = action.payload;
    },

    closeEditMechanicPopup: (state) => {
      state.isEditMechanicPopupOpen = false;
      state.selectedMechanic = null;
    },

    // DELETE
    openDeleteMechanicPopup: (state, action) => {
      state.isDeleteMechanicPopupOpen = true;
      state.selectedMechanic = action.payload;
    },

    closeDeleteMechanicPopup: (state) => {
      state.isDeleteMechanicPopupOpen = false;
      state.selectedMechanic = null;
    },

    // APPROVE
    openApproveMechanicPopup: (state, action) => {
      state.isApproveMechanicPopupOpen = true;
      state.selectedMechanic = action.payload;
    },

    closeApproveMechanicPopup: (state) => {
      state.isApproveMechanicPopupOpen = false;
      state.selectedMechanic = null;
    },

    // REJECT
    openRejectMechanicPopup: (state, action) => {
      state.isRejectMechanicPopupOpen = true;
      state.selectedMechanic = action.payload;
    },

    closeRejectMechanicPopup: (state) => {
      state.isRejectMechanicPopupOpen = false;
      state.selectedMechanic = null;
    },

    // BLOCK
    openBlockMechanicPopup: (state, action) => {
      state.isBlockMechanicPopupOpen = true;
      state.selectedMechanic = action.payload;
    },

    closeBlockMechanicPopup: (state) => {
      state.isBlockMechanicPopupOpen = false;
      state.selectedMechanic = null;
    },

    // UNBLOCK
    openUnblockMechanicPopup: (state, action) => {
      state.isUnblockMechanicPopupOpen = true;
      state.selectedMechanic = action.payload;
    },

    closeUnblockMechanicPopup: (state) => {
      state.isUnblockMechanicPopupOpen = false;
      state.selectedMechanic = null;
    },

    // AVAILABILITY
    openAvailabilityMechanicPopup: (state, action) => {
      state.isAvailabilityMechanicPopupOpen = true;
      state.selectedMechanic = action.payload;
    },

    closeAvailabilityMechanicPopup: (state) => {
      state.isAvailabilityMechanicPopupOpen = false;
      state.selectedMechanic = null;
    },

    // CLEAR ERROR
    clearMechanicManagementError: (state) => {
      state.error = null;
    },

    // CLEAR SUCCESS
    clearMechanicManagementSuccess: (state) => {
      state.success = null;
    },

    // CLEAR SELECTED MECHANIC
    clearSelectedMechanic: (state) => {
      state.selectedMechanic = null;
      state.mechanic = null;
    },
  },

  extraReducers: (builder) => {
    // CREATE MECHANIC
    builder
      .addCase(CreateMechanicThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(CreateMechanicThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        if (action.payload.mechanic) {
          state.mechanics.unshift(action.payload.mechanic);
        }
      })
      .addCase(CreateMechanicThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // GET ALL MECHANICS
    builder
      .addCase(GetAllMechanicsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(GetAllMechanicsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.mechanics = action.payload.mechanics || [];
      })
      .addCase(GetAllMechanicsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // GET MECHANIC STATS
    builder
      .addCase(GetMechanicStatsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(GetMechanicStatsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.stats || action.payload;
      })
      .addCase(GetMechanicStatsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // GET SINGLE MECHANIC
    builder
      .addCase(GetMechanicByIdThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(GetMechanicByIdThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.mechanic = action.payload.mechanic || action.payload;
      })
      .addCase(GetMechanicByIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // UPDATE MECHANIC
    builder
      .addCase(UpdateMechanicThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(UpdateMechanicThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        const updatedMechanic = action.payload.mechanic;

        if (updatedMechanic) {
          state.mechanic = updatedMechanic;

          state.mechanics = state.mechanics.map((mechanic) =>
            mechanic._id === updatedMechanic._id ? updatedMechanic : mechanic,
          );
        }
      })
      .addCase(UpdateMechanicThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // DELETE MECHANIC
    builder
      .addCase(DeleteMechanicThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(DeleteMechanicThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        const deletedId = action.meta.arg;

        state.mechanics = state.mechanics.filter(
          (mechanic) => mechanic._id !== deletedId,
        );

        if (state.mechanic?._id === deletedId) {
          state.mechanic = null;
        }
      })
      .addCase(DeleteMechanicThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // APPROVE MECHANIC
    builder
      .addCase(ApproveMechanicThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(ApproveMechanicThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        const approvedMechanic = action.payload.mechanic;

        if (approvedMechanic) {
          state.mechanics = state.mechanics.map((mechanic) =>
            mechanic._id === approvedMechanic._id ? approvedMechanic : mechanic,
          );

          if (state.mechanic?._id === approvedMechanic._id) {
            state.mechanic = approvedMechanic;
          }
        }
      })
      .addCase(ApproveMechanicThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // REJECT MECHANIC
    builder
      .addCase(RejectMechanicThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(RejectMechanicThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        const rejectedMechanic = action.payload.mechanic;

        if (rejectedMechanic) {
          state.mechanics = state.mechanics.map((mechanic) =>
            mechanic._id === rejectedMechanic._id ? rejectedMechanic : mechanic,
          );

          if (state.mechanic?._id === rejectedMechanic._id) {
            state.mechanic = rejectedMechanic;
          }
        }
      })
      .addCase(RejectMechanicThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // BLOCK MECHANIC
    builder
      .addCase(BlockMechanicThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(BlockMechanicThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        const blockedMechanic = action.payload.mechanic;

        if (blockedMechanic) {
          state.mechanics = state.mechanics.map((mechanic) =>
            mechanic._id === blockedMechanic._id ? blockedMechanic : mechanic,
          );

          if (state.mechanic?._id === blockedMechanic._id) {
            state.mechanic = blockedMechanic;
          }
        }
      })
      .addCase(BlockMechanicThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // UNBLOCK MECHANIC
    builder
      .addCase(UnblockMechanicThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(UnblockMechanicThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        const unblockedMechanic = action.payload.mechanic;

        if (unblockedMechanic) {
          state.mechanics = state.mechanics.map((mechanic) =>
            mechanic._id === unblockedMechanic._id
              ? unblockedMechanic
              : mechanic,
          );

          if (state.mechanic?._id === unblockedMechanic._id) {
            state.mechanic = unblockedMechanic;
          }
        }
      })
      .addCase(UnblockMechanicThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });

    // UPDATE MECHANIC AVAILABILITY
    builder
      .addCase(UpdateMechanicAvailabilityThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(UpdateMechanicAvailabilityThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.success = action.payload.message;

        const updatedMechanic = action.payload.mechanic;

        if (updatedMechanic) {
          state.mechanics = state.mechanics.map((mechanic) =>
            mechanic._id === updatedMechanic._id ? updatedMechanic : mechanic,
          );

          if (state.mechanic?._id === updatedMechanic._id) {
            state.mechanic = updatedMechanic;
          }
        }
      })
      .addCase(UpdateMechanicAvailabilityThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload?.message || action.error.message;
      });
  },
});
export const {
  openCreateMechanicPopup,
  closeCreateMechanicPopup,

  openEditMechanicPopup,
  closeEditMechanicPopup,

  openDeleteMechanicPopup,
  closeDeleteMechanicPopup,

  openApproveMechanicPopup,
  closeApproveMechanicPopup,

  openRejectMechanicPopup,
  closeRejectMechanicPopup,

  openBlockMechanicPopup,
  closeBlockMechanicPopup,

  openUnblockMechanicPopup,
  closeUnblockMechanicPopup,

  openAvailabilityMechanicPopup,
  closeAvailabilityMechanicPopup,

  clearMechanicManagementError,
  clearMechanicManagementSuccess,
  clearSelectedMechanic,
} = mechanicManagementSlice.actions;
const mechanicManagementReducer = mechanicManagementSlice.reducer;
export default mechanicManagementReducer;
