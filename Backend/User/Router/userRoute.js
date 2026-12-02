import express from "express";
import { isAuthorized } from "../../middleware/isAuthorized.js";
import upload from "../../middleware/upload.js";

import {
    register,
    verifyOTP,
    login,
    forgotPassword,
    resetPassword,
    logout,
    resendOTP,
    updateProfilePhoto,
    updateProfile,
    deleteProfilePhoto
} from "../Controller/UserController.js";

const UserRouter = express.Router();

// REGISTER
UserRouter.post("/register", register);
// ResendOTP
UserRouter.post('/resendOTP',resendOTP)

// VERIFY REGISTRATION OTP
UserRouter.post("/verify-otp", verifyOTP);

// LOGIN
UserRouter.post("/login", login);
UserRouter.put("/update-profile", isAuthorized, updateProfile);

// FORGOT PASSWORD
UserRouter.post("/forgot-password", forgotPassword);

// RESET PASSWORD
UserRouter.post("/reset-password", resetPassword);

// LOGOUT
UserRouter.post("/logout", logout);

// UPLOAD OR UPDATE PROFILE PHOTO
UserRouter.put(
    "/profile-photo",
    isAuthorized,
    upload.single("profilePhoto"),
    updateProfilePhoto
);

// DELETE PROFILE PHOTO
UserRouter.delete(
    "/profile-photo",
    isAuthorized,
    deleteProfilePhoto
);

export default UserRouter;