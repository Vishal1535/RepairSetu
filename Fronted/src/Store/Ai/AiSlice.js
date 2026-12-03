
import { createSlice } from "@reduxjs/toolkit";

import { analyzeProblemThunk } from "./AiApi";

const initialState = {
  aiResult: null,
  aiLoading: false,
  aiError: null,
};

const AISlice = createSlice({
  name: "ai",

  initialState,

  reducers: {
    clearAIResult: (state) => {
      state.aiResult = null;
      state.aiError = null;
      state.aiLoading = false;
    },
  },

  extraReducers: (builder) => {
    builder
      // Pending
      .addCase(analyzeProblemThunk.pending, (state) => {
        state.aiLoading = true;
        state.aiError = null;
        state.aiResult = null;
      })

      // Fulfilled
      .addCase(analyzeProblemThunk.fulfilled, (state, action) => {
        state.aiLoading = false;
        state.aiResult = action.payload;
        state.aiError = null;
      })

      // Rejected
      .addCase(analyzeProblemThunk.rejected, (state, action) => {
        state.aiLoading = false;
        state.aiError = action.payload;
      });
  },
});

export const { clearAIResult } = AISlice.actions;
const AiReducer=AISlice.reducer;
export default  AiReducer;
