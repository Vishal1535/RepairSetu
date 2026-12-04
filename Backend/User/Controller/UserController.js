import UserModel from "../Model/user.js";
import sendEmail from "../../configs/nodemailer.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomInt } from "crypto";
import cloudinary from "../../configs/cloudinary.js";
import { Readable } from "stream";

// OTP CONFIGURATION

// Generate 6-digit OTP
const generateOTP = () => {
  return randomInt(100000, 1000000).toString();
};

// OTP expiry: 5 minutes
const OTP_EXPIRY = 5 * 60 * 1000;

// PROFESSIONAL FIXNEAR EMAIL TEMPLATE

const otpEmailTemplate = (otp, purpose = "verification") => {
  const isReset = purpose === "reset";

  const heading = isReset ? "Reset Your Password" : "Verify Your Email";

  const description = isReset
    ? "We received a request to reset your FixNear account password."
    : "Welcome to FixNear! Use the verification code below to complete your registration.";

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FixNear OTP Verification</title>
  </head>

  <body style="
    margin:0;
    padding:0;
    background-color:#f4f1fa;
    font-family:Arial,Helvetica,sans-serif;
  ">

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
      style="
        background-color:#f4f1fa;
        padding:35px 12px;
      ">

      <tr>
        <td align="center">

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
            style="
              max-width:520px;
              background-color:#ffffff;
              border-radius:16px;
              overflow:hidden;
            ">

            <!-- HEADER -->
            <tr>
              <td align="center"
                style="
                  padding:32px 20px;
                  background-color:#211344;
                  color:#ffffff;
                ">

                <h1 style="
                  margin:0;
                  font-size:30px;
                  font-weight:800;
                  letter-spacing:1px;
                  color:#ffffff;
                ">
                  FixNear
                </h1>

                <p style="
                  margin:8px 0 0;
                  font-size:12px;
                  color:#e5d9ff;
                  letter-spacing:1px;
                ">
                  REPAIR. CONNECT. RELAX.
                </p>

              </td>
            </tr>

            <!-- MAIN CONTENT -->
            <tr>
              <td style="padding:35px 25px;">

                <h2 style="
                  margin:0 0 15px;
                  color:#241a39;
                  font-size:24px;
                  text-align:center;
                ">
                  ${heading}
                </h2>

                <p style="
                  color:#625b70;
                  font-size:14px;
                  line-height:1.7;
                  text-align:center;
                  margin:0 0 25px;
                ">
                  ${description}
                </p>

                <p style="
                  color:#625b70;
                  font-size:12px;
                  text-align:center;
                  margin-bottom:12px;
                  letter-spacing:1px;
                  font-weight:bold;
                ">
                  YOUR VERIFICATION CODE
                </p>

                <!-- OTP BOX -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                  style="
                    background-color:#f5f0ff;
                    border:1px dashed #b69ae8;
                    border-radius:12px;
                  ">

                  <tr>
                    <td align="center" style="padding:25px 10px;">

                      <div style="
                        color:#7045c5;
                        font-size:36px;
                        font-weight:800;
                        letter-spacing:8px;
                      ">
                        ${otp}
                      </div>

                      <p style="
                        margin:12px 0 0;
                        color:#71618c;
                        font-size:12px;
                      ">
                        Valid for 5 minutes
                      </p>

                    </td>
                  </tr>
                </table>

                <p style="
                  color:#625b70;
                  font-size:13px;
                  line-height:1.7;
                  margin-top:25px;
                ">
                  Enter this code on the FixNear page to continue.
                  Please do not share this code with anyone.
                </p>

                <!-- SECURITY NOTICE -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                  style="
                    margin-top:22px;
                    background-color:#fff7ed;
                    border-radius:10px;
                  ">

                  <tr>
                    <td style="padding:15px;">

                      <p style="
                        margin:0;
                        color:#9a3412;
                        font-size:12px;
                        line-height:1.7;
                      ">
                        <strong>Security Notice:</strong>
                        Never share this OTP with anyone.
                        FixNear will never ask you to share your OTP.
                      </p>

                    </td>
                  </tr>
                </table>

                <p style="
                  margin-top:25px;
                  color:#8a8296;
                  font-size:12px;
                  line-height:1.7;
                  text-align:center;
                ">
                  If you did not request this, you can safely
                  ignore this email.
                </p>

                <p style="
                  margin-top:25px;
                  color:#241a39;
                  font-size:14px;
                  text-align:center;
                ">
                  Regards,<br />
                  <strong style="color:#7045c5;">
                    Team FixNear
                  </strong>
                </p>

              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td align="center"
                style="
                  padding:20px;
                  background-color:#f3f0f8;
                ">

                <p style="
                  margin:0;
                  color:#81788e;
                  font-size:11px;
                ">
                  &copy; ${new Date().getFullYear()}
                  FixNear. All rights reserved.
                </p>

              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
};

// REGISTER

export const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // 1. Validate fields
    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid name",
      });
    }

    if (typeof email !== "string") {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email",
      });
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    if (!/^\d{10}$/.test(String(phone))) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10 digit phone number",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 2. Find existing account
    let user = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (user && user.isVerified) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }

    if (user && user.role !== "user") {
      return res.status(409).json({
        success: false,
        message: "This email is already registered",
      });
    }

    // 3. Generate OTP and hash password
    const otp = generateOTP();
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create or update unverified user
    if (user) {
      user.name = name.trim();
      user.phone = phone;
      user.password = hashedPassword;
      user.otp = otp;
      user.otpExpires = new Date(Date.now() + OTP_EXPIRY);
    } else {
      user = new UserModel({
        name: name.trim(),
        email: normalizedEmail,
        phone,
        password: hashedPassword,
        role: "user",
        isVerified: false,
        otp,
        otpExpires: new Date(Date.now() + OTP_EXPIRY),
      });
    }

    // 5. Save user first
    await user.save();

    // 6. Respond without waiting for SMTP
    res.status(201).json({
      success: true,
      message: "Account created successfully. OTP is being sent to your email.",
      email: normalizedEmail,
    });

    // 7. Send OTP email in background
    sendEmail({
      to: normalizedEmail,
      subject: "FixNear - Email Verification OTP",
      html: otpEmailTemplate(otp, "verification"),
    })
      .then(() => {
        console.log("Registration OTP email sent:", normalizedEmail);
      })
      .catch((emailError) => {
        console.error("Registration OTP email failed:", emailError.message);
      });
  } catch (error) {
    console.error("Register Error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Registration failed. Please try again.",
      });
    }
  }
};

// VERIFY REGISTRATION OTP

export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    const user = await UserModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Account is already verified",
      });
    }

    // Check whether OTP exists and has expired
    if (
      !user.otp ||
      !user.otpExpires ||
      user.otpExpires.getTime() <= Date.now()
    ) {
      return res.status(400).json({
        success: false,
        message: "OTP is invalid or expired. Please resend OTP.",
      });
    }

    // Direct OTP comparison; no bcrypt comparison
    if (String(otp) !== String(user.otp)) {
      return res.status(400).json({
        success: false,
        message: "Incorrect OTP",
      });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpires = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Email verified successfully. You can now log in.",
    });
  } catch (error) {
    console.error("OTP verification error:", error.message);

    return res.status(500).json({
      success: false,
      message: "OTP verification failed",
    });
  }
};

// RESEND REGISTRATION OTP

export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        success: false,
        message: "Valid email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await UserModel.findOne({
      email: normalizedEmail,
      isVerified: false,
      role: "user",
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Unverified account not found",
      });
    }

    // Generate new OTP
    const otp = generateOTP();

    user.otp = otp;
    user.otpExpires = new Date(Date.now() + OTP_EXPIRY);

    // Save OTP in database
    await user.save();

    // Send response immediately
    res.status(200).json({
      success: true,
      message: "OTP request received. Please check your email.",
    });

    // Send email in background
    sendEmail({
      to: normalizedEmail,
      subject: "FixNear - New Email Verification OTP",
      html: otpEmailTemplate(otp, "verification"),
    })
      .then(() => {
        console.log("Resend OTP email sent:", normalizedEmail);
      })
      .catch((emailError) => {
        console.error("Resend OTP email failed:", emailError.message);
      });
  } catch (error) {
    console.error("Resend OTP Error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Unable to resend OTP. Please try again.",
      });
    }
  }
};

// LOGIN

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2. Find user
    const user = await UserModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 3. Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 4. Check verification
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in",
      });
    }

    // 5. Check account status
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive",
      });
    }

    // 6. Check JWT secret
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing");

      return res.status(500).json({
        success: false,
        message: "Server configuration error",
      });
    }

    // 7. Generate JWT
    const token = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    // 8. Production cookie configuration
    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    // 9. Send response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profilePhoto: user.profilePhoto,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again later.",
    });
  }
};

// FORGOT PASSWORD - SEND OTP

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await UserModel.findOne({
      email: normalizedEmail,
      isVerified: true,
    });

    // Do not reveal whether account exists
    if (!user) {
      return res.status(200).json({
        success: true,
        message: "If the verified account exists, an OTP will be sent.",
      });
    }

    // Generate OTP
    const otp = generateOTP();

    user.otp = otp;
    user.otpExpires = new Date(Date.now() + OTP_EXPIRY);

    // Save OTP first
    await user.save();

    // Respond immediately
    res.status(200).json({
      success: true,
      message: "If the verified account exists, an OTP will be sent.",
    });

    // Send email in background
    sendEmail({
      to: normalizedEmail,
      subject: "FixNear - Password Reset OTP",
      html: otpEmailTemplate(otp, "reset"),
    })
      .then(() => {
        console.log("Password reset OTP email sent:", normalizedEmail);
      })
      .catch((emailError) => {
        console.error("Password reset OTP email failed:", emailError.message);
      });
  } catch (error) {
    console.error("Forgot Password Error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Could not process password reset request",
      });
    }
  }
};

// RESET PASSWORD

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email, OTP and new password are required",
      });
    }

    if (typeof newPassword !== "string" || newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters",
      });
    }

    const user = await UserModel.findOne({
      email: email.trim().toLowerCase(),
      isVerified: true,
    });

    // Check whether OTP exists and has expired
    if (
      !user ||
      !user.otp ||
      !user.otpExpires ||
      user.otpExpires.getTime() <= Date.now()
    ) {
      return res.status(400).json({
        success: false,
        message: "OTP is invalid or expired. Request a new OTP.",
      });
    }

    // Direct OTP comparison; no bcrypt comparison
    if (String(otp) !== String(user.otp)) {
      return res.status(400).json({
        success: false,
        message: "Incorrect OTP",
      });
    }

    // Password must still be hashed
    user.password = await bcrypt.hash(newPassword, 12);

    // Clear OTP after successful password reset
    user.otp = null;
    user.otpExpires = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully. Please log in.",
    });
  } catch (error) {
    console.error("Reset password error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Password reset failed",
    });
  }
};

// LOGOUT

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

// UPLOAD OR UPDATE PROFILE PHOTO

export const updateProfilePhoto = async (req, res) => {
  let newPublicId = null;

  try {
    // 1. Check whether a file was received
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a profile photo",
      });
    }

    // 2. Find logged-in user
    const user = await UserModel.findById(req.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 3. Upload image to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "FixNear/profile-photos",
          resource_type: "image",
        },
        (error, uploadResult) => {
          if (error) {
            return reject(error);
          }

          if (!uploadResult) {
            return reject(
              new Error("Cloudinary did not return an upload result"),
            );
          }

          resolve(uploadResult);
        },
      );

      uploadStream.on("error", reject);

      Readable.from(req.file.buffer).pipe(uploadStream);
    });

    newPublicId = result.public_id;

    // 4. Store the old image ID
    const oldPublicId = user.profilePhotoPublicId;

    // 5. Update profile photo details
    user.profilePhoto = result.secure_url;
    user.profilePhotoPublicId = result.public_id;

    // 6. Save changes in MongoDB
    await user.save();

    // 7. Delete the old image after successful database update
    if (oldPublicId && oldPublicId !== newPublicId) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (deleteError) {
        console.error("Old profile photo deletion failed:", {
          message: deleteError.message,
          http_code: deleteError.http_code,
        });
      }
    }

    // 8. Send success response
    return res.status(200).json({
      success: true,
      message: "Profile photo updated successfully",
      profilePhoto: user.profilePhoto,
    });
  } catch (error) {
    // 9. Log detailed error information
    console.error("Profile photo upload error details:", {
      message: error.message,
      http_code: error.http_code,
      name: error.name,
      error: error.error,
      stack: error.stack,
    });

    // 10. Clean up the newly uploaded image if database update failed
    if (newPublicId) {
      try {
        await cloudinary.uploader.destroy(newPublicId);
      } catch (cleanupError) {
        console.error("New image cleanup failed:", {
          message: cleanupError.message,
          http_code: cleanupError.http_code,
        });
      }
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update profile photo",
    });
  }
};

// DELETE PROFILE PHOTO

export const deleteProfilePhoto = async (req, res) => {
  try {
    const user = await UserModel.findById(req.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check whether a profile photo exists
    if (!user.profilePhoto && !user.profilePhotoPublicId) {
      return res.status(400).json({
        success: false,
        message: "No profile photo to delete",
      });
    }

    // Delete image from Cloudinary
    if (user.profilePhotoPublicId) {
      const result = await cloudinary.uploader.destroy(
        user.profilePhotoPublicId,
        { resource_type: "image" },
      );

      if (result.result !== "ok" && result.result !== "not found") {
        return res.status(502).json({
          success: false,
          message: "Could not delete profile photo from Cloudinary",
        });
      }
    }

    // Clear photo details from MongoDB
    user.profilePhoto = "";
    user.profilePhotoPublicId = "";

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile photo deleted successfully",
      profilePhoto: "",
    });
  } catch (error) {
    console.error("Profile photo deletion error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete profile photo",
    });
  }
};

/* =========================================
   UPDATE PROFILE DETAILS
========================================= */

export const updateProfile = async (req, res) => {
  try {
    const { name, phone, currentPassword, newPassword } = req.body;

    // 1. Find logged-in user
    const user = await UserModel.findById(req.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 2. Update Name
    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      user.name = name.trim();
    }

    // 3. Update Phone
    if (phone !== undefined) {
      if (typeof phone !== "string" || !phone.trim()) {
        return res.status(400).json({
          success: false,
          message: "Phone number cannot be empty",
        });
      }

      user.phone = phone.trim();
    }

    // 4. Update Password
    if (currentPassword || newPassword) {
      // Both passwords are required
      if (!currentPassword || !newPassword) {
        return res.status(400).json({
          success: false,
          message: "Current password and new password are required",
        });
      }

      // New password validation
      if (typeof newPassword !== "string" || newPassword.length < 8) {
        return res.status(400).json({
          success: false,
          message: "New password must be at least 8 characters",
        });
      }

      // Verify current password
      const isPasswordValid = await bcrypt.compare(
        currentPassword,
        user.password,
      );

      if (!isPasswordValid) {
        return res.status(400).json({
          success: false,
          message: "Current password is incorrect",
        });
      }

      // Hash new password
      user.password = await bcrypt.hash(newPassword, 12);
    }

    // 5. Save Updated Profile
    await user.save();

    // 6. Send Updated User Data
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profilePhoto: user.profilePhoto || "",
      },
    });
  } catch (error) {
    console.error("Update profile error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};
