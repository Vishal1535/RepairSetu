import mongoose from "mongoose";
import ChatModel from "../../Chat/Model/ChatModel.js";
import BookingModel from "../Model/BookingModel.js";
import MechanicModel from "../../Mechanic/Model/MechanicModel.js";
import sendEmail from "../../configs/nodemailer.js";

// ======================================
// HELPER: GET LOGGED-IN MECHANIC
// ======================================

const getLoggedInMechanic = async (userId) => {
  return await MechanicModel.findOne({ user: userId });
};

// ======================================
// HELPER: VALIDATE MONGODB ID
// ======================================

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// ======================================
// HELPER: POPULATE BOOKING
// ======================================

const populateBooking = (query) => {
  return query
    .populate({
      path: "user",
      select: "name email phone profilePhoto",
    })
    .populate({
      path: "mechanic",
      select: "shopName services experience rating user",
      populate: {
        path: "user",
        select: "name email phone profilePhoto",
      },
    });
};

// ======================================
// HELPER: ESCAPE HTML
// ======================================

const escapeHTML = (value = "") => {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
};

// ======================================
// HELPER: FORMAT PRICE
// ======================================

const formatPrice = (price) => {
  return `₹${Number(price || 0).toLocaleString("en-IN")}`;
};

// ======================================
// HELPER: STATUS DETAILS
// ======================================

const getStatusDetails = (status) => {
  const statusDetails = {
    accepted: {
      title: "Booking Accepted!",
      message:
        "Great news! The mechanic has accepted your booking request and responded to your price offer.",
      color: "#2563eb",
      background: "#eff6ff",
    },

    rejected: {
      title: "Booking Update",
      message:
        "The mechanic is unable to accept your booking request at this time.",
      color: "#dc2626",
      background: "#fef2f2",
    },

    "in-progress": {
      title: "Your Service Has Started!",
      message: "The mechanic has started working on your repair service.",
      color: "#d97706",
      background: "#fffbeb",
    },

    completed: {
      title: "Service Completed!",
      message:
        "Your mechanic has marked your repair service as completed. Thank you for choosing FixNear!",
      color: "#059669",
      background: "#ecfdf5",
    },
  };

  return statusDetails[status];
};

// ======================================
// HELPER: SEND USER STATUS EMAIL
// ======================================

const sendBookingStatusEmail = async (booking) => {
  try {
    const user = booking.user;
    const mechanic = booking.mechanic;
    const mechanicUser = mechanic?.user;

    if (!user?.email) {
      throw new Error("User email not found");
    }

    const statusInfo = getStatusDetails(booking.status);

    if (!statusInfo) {
      throw new Error("Invalid booking status for email");
    }

    let priceDetails = "";

    // Accepted booking
    if (booking.status === "accepted") {
      priceDetails = `
        <tr>
          <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
            Your Offer
          </td>
          <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;">
            ${formatPrice(booking.userOffer)}
          </td>
        </tr>
      `;

      if (booking.finalPrice !== null && booking.finalPrice !== undefined) {
        priceDetails += `
          <tr>
            <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
              Accepted Final Price
            </td>
            <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#059669;">
              ${formatPrice(booking.finalPrice)}
            </td>
          </tr>
        `;
      } else {
        priceDetails += `
          <tr>
            <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
              Mechanic's Counter Offer
            </td>
            <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#2563eb;">
              ${formatPrice(booking.mechanicPrice)}
            </td>
          </tr>
        `;
      }
    }

    // Final price for other statuses
    if (
      booking.finalPrice !== null &&
      booking.finalPrice !== undefined &&
      booking.status !== "accepted"
    ) {
      priceDetails += `
        <tr>
          <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
            Final Price
          </td>
          <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#059669;">
            ${formatPrice(booking.finalPrice)}
          </td>
        </tr>
      `;
    }

    const acceptedMessage =
      booking.status === "accepted"
        ? booking.finalPrice !== null && booking.finalPrice !== undefined
          ? `
            <div style="margin-top:22px;padding:16px;background:#ecfdf5;border-radius:9px;">
              <p style="margin:0;font-size:13px;color:#047857;line-height:1.7;">
                The mechanic has accepted your offer.
                Your final price is ${formatPrice(booking.finalPrice)}.
              </p>
            </div>
          `
          : `
            <div style="margin-top:22px;padding:16px;background:#eff6ff;border-radius:9px;">
              <p style="margin:0;font-size:13px;color:#1e40af;line-height:1.7;">
                The mechanic has sent you a counter offer of
                ${formatPrice(booking.mechanicPrice)}.
                Please log in to FixNear to review and accept the price.
              </p>
            </div>
          `
        : "";

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>

      <body style="
        margin:0;
        padding:25px 10px;
        background:#f4f6fb;
        font-family:Arial,Helvetica,sans-serif;
        color:#1f2937;
      ">

        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center">

              <table width="100%" cellpadding="0" cellspacing="0"
                style="
                  max-width:600px;
                  background:#ffffff;
                  border-radius:14px;
                  overflow:hidden;
                  border:1px solid #e5e7eb;
                ">

                <tr>
                  <td style="background:#2563eb;padding:28px;text-align:center;">
                    <h1 style="margin:0;color:#ffffff;font-size:29px;">
                      FixNear
                    </h1>

                    <p style="color:#dbeafe;margin:8px 0 0;font-size:13px;">
                      Reliable Repair Services Near You
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:30px 25px;">

                    <h2 style="margin:0 0 12px;font-size:23px;color:#111827;">
                      Hello ${escapeHTML(user.name || "Customer")}!
                    </h2>

                    <div style="
                      padding:17px;
                      border-radius:10px;
                      background:${statusInfo.background};
                      margin-bottom:25px;
                    ">

                      <h3 style="margin:0 0 8px;color:${statusInfo.color};font-size:17px;">
                        ${statusInfo.title}
                      </h3>

                      <p style="margin:0;color:#374151;font-size:13px;line-height:1.7;">
                        ${statusInfo.message}
                      </p>

                    </div>

                    <h3 style="font-size:16px;margin-bottom:12px;color:#111827;">
                      Booking Information
                    </h3>

                    <table width="100%" cellpadding="0" cellspacing="0"
                      style="border:1px solid #e5e7eb;border-collapse:collapse;font-size:13px;">

                      <tr>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
                          Booking ID
                        </td>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;">
                          ${escapeHTML(booking._id)}
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
                          Service
                        </td>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;">
                          ${escapeHTML(booking.service)}
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
                          Mechanic
                        </td>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;">
                          ${escapeHTML(mechanicUser?.name || "N/A")}
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
                          Shop Name
                        </td>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;">
                          ${escapeHTML(mechanic?.shopName || "N/A")}
                        </td>
                      </tr>

                      <tr>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;color:#6b7280;">
                          Status
                        </td>
                        <td style="padding:12px;border-bottom:1px solid #e5e7eb;font-weight:bold;color:${statusInfo.color};">
                          ${escapeHTML(booking.status)}
                        </td>
                      </tr>

                      ${priceDetails}

                    </table>

                    ${acceptedMessage}

                    <p style="margin-top:25px;font-size:13px;color:#6b7280;line-height:1.7;">
                      Thank you for using FixNear. We appreciate your trust!
                    </p>

                  </td>
                </tr>

                <tr>
                  <td style="
                    padding:22px;
                    text-align:center;
                    background:#f9fafb;
                    border-top:1px solid #e5e7eb;
                  ">
                    <p style="margin:0 0 7px;color:#2563eb;font-weight:bold;font-size:14px;">
                      FixNear
                    </p>

                    <p style="margin:0;color:#9ca3af;font-size:12px;line-height:1.6;">
                      Making repair services easier and more accessible.
                      <br/>
                      This is an automated email. Please do not reply.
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

    await sendEmail({
      to: user.email,
      subject: `FixNear - ${statusInfo.title}`,
      html,
    });

    return true;
  } catch (error) {
    console.error("Booking Status Email Error:", error);
    return false;
  }
};

// ======================================
// HELPER: SEND EMAIL AFTER STATUS CHANGE
// ======================================

const notifyUser = async (bookingId) => {
  const booking = await populateBooking(BookingModel.findById(bookingId));

  if (!booking) {
    console.error("Booking not found while sending status email");
    return false;
  }

  return await sendBookingStatusEmail(booking);
};

// ======================================
// HELPER: CREATE OR UPDATE BOOKING CHAT
// ======================================

const ensureBookingChat = async (booking, mechanic) => {
  const userId = booking.user;
  const mechanicUserId = mechanic.user;

  if (!userId || !mechanicUserId) {
    throw new Error("Booking participants not found");
  }

  const chat = await ChatModel.findOneAndUpdate(
    {
      booking: booking._id,
    },
    {
      $setOnInsert: {
        booking: booking._id,
      },
      $addToSet: {
        participants: {
          $each: [userId, mechanicUserId],
        },
      },
    },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
      runValidators: true,
    },
  );

  if (!chat) {
    throw new Error("Unable to create booking chat");
  }

  return chat;
};

// ======================================
// 1. GET INCOMING BOOKINGS
// ======================================

export const getIncomingBookings = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const bookings = await populateBooking(
      BookingModel.find({
        mechanic: mechanic._id,
        status: "pending",
      }).sort({ createdAt: -1 }),
    );

    return res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Incoming Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch incoming bookings",
    });
  }
};

// ======================================
// 2. GET ALL MECHANIC BOOKINGS
// ======================================

export const getMyBookings = async (req, res) => {
  try {
    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const bookings = await populateBooking(
      BookingModel.find({
        mechanic: mechanic._id,
      }).sort({ createdAt: -1 }),
    );

    return res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Mechanic Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

// ======================================
// 3. GET SINGLE BOOKING DETAILS
// ======================================

export const getBookingDetails = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const booking = await populateBooking(
      BookingModel.findOne({
        _id: bookingId,
        mechanic: mechanic._id,
      }),
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error("Get Booking Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch booking details",
    });
  }
};

// ======================================
// 4. ACCEPT BOOKING + SEND COUNTER OFFER
// ======================================

export const acceptBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { mechanicPrice } = req.body;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const price = Number(mechanicPrice);

    if (
      mechanicPrice === undefined ||
      mechanicPrice === null ||
      mechanicPrice === "" ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid mechanic price",
      });
    }

    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const booking = await BookingModel.findOneAndUpdate(
      {
        _id: bookingId,
        mechanic: mechanic._id,
        status: "pending",
      },
      {
        $set: {
          status: "accepted",
          mechanicPrice: price,
          finalPrice: null,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!booking) {
      return res.status(400).json({
        success: false,
        message: "Booking not found or already processed",
      });
    }

    const chat = await ensureBookingChat(booking, mechanic);

    const emailSent = await notifyUser(booking._id);

    const updatedBooking = await populateBooking(
      BookingModel.findById(booking._id),
    );

    return res.status(200).json({
      success: true,
      message: "Counter offer sent successfully",
      emailSent,
      chatId: chat._id,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("Accept Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send counter offer",
      error: error.message,
    });
  }
};

// ======================================
// 5. ACCEPT USER'S INITIAL OFFER
// ======================================

export const acceptUserOffer = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    // Only pending booking belonging to logged-in mechanic
    const existingBooking = await BookingModel.findOne({
      _id: bookingId,
      mechanic: mechanic._id,
      status: "pending",
    });

    if (!existingBooking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or already processed",
      });
    }

    const userOffer = Number(existingBooking.userOffer);

    if (!Number.isFinite(userOffer) || userOffer <= 0) {
      return res.status(400).json({
        success: false,
        message: "User offer is invalid",
      });
    }

    // Directly accept customer's offer
    const booking = await BookingModel.findOneAndUpdate(
      {
        _id: bookingId,
        mechanic: mechanic._id,
        status: "pending",
      },
      {
        $set: {
          status: "accepted",
          mechanicPrice: userOffer,
          finalPrice: userOffer,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!booking) {
      return res.status(400).json({
        success: false,
        message: "Booking has already been processed",
      });
    }

    const chat = await ensureBookingChat(booking, mechanic);

    const emailSent = await notifyUser(booking._id);

    const updatedBooking = await populateBooking(
      BookingModel.findById(booking._id),
    );

    return res.status(200).json({
      success: true,
      message: "User's offer accepted successfully",
      emailSent,
      chatId: chat._id,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("Accept User Offer Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to accept user's offer",
      error: error.message,
    });
  }
};

// ======================================
// 6. REJECT BOOKING
// ======================================

export const rejectBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const booking = await BookingModel.findOne({
      _id: bookingId,
      mechanic: mechanic._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending bookings can be rejected",
      });
    }

    booking.status = "rejected";

    // Automatically delete after 3 days
    booking.deleteAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking rejected successfully",
      booking,
    });
  } catch (error) {
    console.error("Reject Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to reject booking",
    });
  }
};

// ======================================
// 7. UPDATE BOOKING STATUS
// Accepted -> In Progress -> Completed
// ======================================

export const updateBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const allowedStatuses = ["in-progress", "completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status",
      });
    }

    const mechanic = await getLoggedInMechanic(req.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic profile not found",
      });
    }

    const booking = await BookingModel.findOne({
      _id: bookingId,
      mechanic: mechanic._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // START SERVICE
    if (status === "in-progress") {
      if (booking.status !== "accepted") {
        return res.status(400).json({
          success: false,
          message: "Only accepted bookings can be started",
        });
      }

      if (booking.finalPrice == null) {
        return res.status(400).json({
          success: false,
          message:
            "Customer must accept your counter offer before starting the service",
        });
      }

      if (booking.mechanicPrice !== booking.finalPrice) {
        return res.status(400).json({
          success: false,
          message: "Final price does not match the mechanic's quoted price",
        });
      }
    }

    // COMPLETE SERVICE
    if (status === "completed") {
      if (booking.status !== "in-progress") {
        return res.status(400).json({
          success: false,
          message: "Only in-progress bookings can be completed",
        });
      }

      if (booking.finalPrice == null) {
        return res.status(400).json({
          success: false,
          message: "Final price is not confirmed",
        });
      }
    }

    booking.status = status;

    // COMPLETED BOOKING DELETE AFTER 30 DAYS
    if (status === "completed") {
      const completedDate = new Date();

      booking.completedAt = completedDate;

      booking.deleteAt = new Date(
        completedDate.getTime() + 30 * 24 * 60 * 60 * 1000,
      );
    }

    await booking.save();

    // SEND EMAIL
    let emailSent = false;

    try {
      emailSent = await notifyUser(booking._id);
    } catch (emailError) {
      console.error("Booking Status Email Error:", emailError);
    }

    // FETCH UPDATED BOOKING
    const updatedBooking = await populateBooking(
      BookingModel.findById(booking._id),
    );

    return res.status(200).json({
      success: true,
      message:
        status === "completed"
          ? "Service completed successfully!"
          : "Service started successfully!",
      emailSent,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("Update Booking Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update booking status",
    });
  }
};
