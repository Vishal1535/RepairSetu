import { createSlice } from "@reduxjs/toolkit";

import {
  RegisterThunk,
  VerifyOTPThunk,
  LoginThunk,
  ForgotPasswordThunk,
  ResetPasswordThunk,
  LogoutThunk,
  UpdateProfileThunk,
  UpdateProfilePhotoThunk,
  DeleteProfilePhotoThunk,
  ResendOTPThunk,
} from "./userApi";

// AUTH EXPIRY: 24 HOURS
const AUTH_EXPIRY = 24 * 60 * 60 * 1000;

// GET SAVED USER
const getSavedUser = () => {
  try {
    const savedUser = localStorage.getItem("fixnearUser");
    const loginTime = localStorage.getItem("fixnearLoginTime");

    if (!savedUser || !loginTime) {
      localStorage.removeItem("fixnearUser");
      localStorage.removeItem("fixnearLoginTime");
      return null;
    }

    const elapsedTime = Date.now() - Number(loginTime);

    if (elapsedTime >= AUTH_EXPIRY || elapsedTime < 0) {
      localStorage.removeItem("fixnearUser");
      localStorage.removeItem("fixnearLoginTime");
      return null;
    }

    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("fixnearUser");
    localStorage.removeItem("fixnearLoginTime");
    return null;
  }
};

// INITIAL STATE
const savedUser = getSavedUser();

const initialState = {
  user: savedUser,
  isAuthorized: Boolean(savedUser),
  loading: false,
  error: null,
  initialized: true,
  // PROFILE POPUPS
  isEditProfilePopupOpen: false,
  isEditAddressPopupOpen: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,

  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },

    // CLEAR USER DATA
    clearUser: (state) => {
      state.user = null;
      state.isAuthorized = false;
      state.initialized = true;

      localStorage.removeItem("fixnearUser");
      localStorage.removeItem("fixnearLoginTime");
    },

    // CHECK AUTH EXPIRY
    checkAuthExpiry: (state) => {
      const loginTime = localStorage.getItem("fixnearLoginTime");

      if (
        !loginTime ||
        Date.now() - Number(loginTime) >= AUTH_EXPIRY ||
        Date.now() - Number(loginTime) < 0
      ) {
        state.user = null;
        state.isAuthorized = false;
        state.initialized = true;

        localStorage.removeItem("fixnearUser");
        localStorage.removeItem("fixnearLoginTime");
      }
    },
    // OPEN EDIT PROFILE POPUP
    openEditProfilePopup: (state) => {
      state.isEditProfilePopupOpen = true;
    },

    // CLOSE EDIT PROFILE POPUP
    closeEditProfilePopup: (state) => {
      state.isEditProfilePopupOpen = false;
    },

    // OPEN EDIT ADDRESS POPUP
    openEditAddressPopup: (state) => {
      state.isEditAddressPopupOpen = true;
    },

    // CLOSE EDIT ADDRESS POPUP
    closeEditAddressPopup: (state) => {
      state.isEditAddressPopupOpen = false;
    },

    // CLOSE ALL PROFILE POPUPS
    closeAllProfilePopups: (state) => {
      state.isEditProfilePopupOpen = false;
      state.isEditAddressPopupOpen = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // REGISTER
      .addCase(RegisterThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(RegisterThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(RegisterThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Registration failed";
      })

      // VERIFY OTP
      .addCase(VerifyOTPThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(VerifyOTPThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(VerifyOTPThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "OTP verification failed";
      })

      // RESEND OTP
      .addCase(ResendOTPThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ResendOTPThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(ResendOTPThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Resending OTP failed";
      })

      // LOGIN
      .addCase(LoginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(LoginThunk.fulfilled, (state, action) => {
        state.loading = false;

        const user = action.payload?.user;

        if (user) {
          state.user = user;
          state.isAuthorized = true;
          state.initialized = true;

          localStorage.setItem("fixnearUser", JSON.stringify(user));
          localStorage.setItem("fixnearLoginTime", Date.now().toString());
        }
      })
      .addCase(LoginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Login failed";
        state.isAuthorized = false;
        state.user = null;
      })

      // FORGOT PASSWORD
      .addCase(ForgotPasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ForgotPasswordThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(ForgotPasswordThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Forgot password failed";
      })

      // RESET PASSWORD
      .addCase(ResetPasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ResetPasswordThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(ResetPasswordThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Password reset failed";
      })

      // LOGOUT
      .addCase(LogoutThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(LogoutThunk.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthorized = false;
        state.initialized = true;

        localStorage.removeItem("fixnearUser");
        localStorage.removeItem("fixnearLoginTime");
      })
      .addCase(LogoutThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Logout failed";
      })

      // UPDATE PROFILE DETAILS
      .addCase(UpdateProfileThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(UpdateProfileThunk.fulfilled, (state, action) => {
        state.loading = false;

        const updatedUser = action.payload?.user;

        if (state.user && updatedUser) {
          state.user = {
            ...state.user,
            ...updatedUser,
          };

          localStorage.setItem("fixnearUser", JSON.stringify(state.user));
        }
      })
      .addCase(UpdateProfileThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Profile update failed";
      })

      // UPDATE PROFILE PHOTO
      .addCase(UpdateProfilePhotoThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(UpdateProfilePhotoThunk.fulfilled, (state, action) => {
        state.loading = false;

        if (state.user) {
          state.user.profilePhoto = action.payload.profilePhoto;

          localStorage.setItem("fixnearUser", JSON.stringify(state.user));
        }
      })
      .addCase(UpdateProfilePhotoThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Profile photo update failed";
      })

      // DELETE PROFILE PHOTO
      .addCase(DeleteProfilePhotoThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(DeleteProfilePhotoThunk.fulfilled, (state) => {
        state.loading = false;

        if (state.user) {
          state.user.profilePhoto = null;

          localStorage.setItem("fixnearUser", JSON.stringify(state.user));
        }
      })
      .addCase(DeleteProfilePhotoThunk.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Profile photo deletion failed";
      });
  },
});

export const {
  clearUserError,
  clearUser,
  checkAuthExpiry, 
  // PROFILE POPUP ACTIONS
  openEditProfilePopup,
  closeEditProfilePopup,
  openEditAddressPopup,
  closeEditAddressPopup,
  closeAllProfilePopups,
} = userSlice.actions;

const userReducer = userSlice.reducer;

export default userReducer;
