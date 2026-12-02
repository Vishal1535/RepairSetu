import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosInstance";

// REGISTER
export const RegisterThunk = createAsyncThunk(
  "user/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/register", userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// VERIFY OTP
export const VerifyOTPThunk = createAsyncThunk(
  "user/verifyOTP",
  async (otpData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/verify-otp", otpData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// LOGIN
export const LoginThunk = createAsyncThunk(
  "user/login",
  async (loginData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/login", loginData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// FORGOT PASSWORD
export const ForgotPasswordThunk = createAsyncThunk(
  "user/forgotPassword",
  async (emailData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/forgot-password", emailData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// RESET PASSWORD
export const ResetPasswordThunk = createAsyncThunk(
  "user/resetPassword",
  async (resetData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/reset-password", resetData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// LOGOUT
export const LogoutThunk = createAsyncThunk(
  "user/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/logout");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// UPDATE PROFILE DETAILS
export const UpdateProfileThunk = createAsyncThunk(
  "user/updateProfile",
  async (profileData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put("/update-profile", profileData);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// UPDATE PROFILE PHOTO
export const UpdateProfilePhotoThunk = createAsyncThunk(
  "user/updateProfilePhoto",
  async (photoFile, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("profilePhoto", photoFile);

      const response = await axiosInstance.put("/profile-photo", formData);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// DELETE PROFILE PHOTO
export const DeleteProfilePhotoThunk = createAsyncThunk(
  "user/deleteProfilePhoto",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete("/profile-photo");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// RESEND OTP
export const ResendOTPThunk = createAsyncThunk(
  "user/resendOTP",
  async (emailData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/resendOTP", emailData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);
