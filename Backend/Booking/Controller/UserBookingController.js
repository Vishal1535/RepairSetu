import mongoose from "mongoose";

import BookingModel from "../Model/BookingModel.js";
import UserModel from "../../User/Model/user.js";
import UserAddressModel from "../../User/Model/UserAddressModel.js";
import MechanicModel from "../../Mechanic/Model/MechanicModel.js";
import AddressModel from "../../Mechanic/Model/AddressModel.js";
import ReviewModel from "../../Mechanic/Model/ReviewModel.js";

import sendEmail from "../../configs/nodemailer.js";
import ChatModel from "../../Chat/Model/ChatModel.js";

// ======================================
// HELPER: VALIDATE MONGODB ID
// ======================================

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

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
// HELPER: FORMAT DATE
// ======================================

const formatDate = (date) => {
  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
};

// ======================================
// HELPER: ADDRESS SNAPSHOT
// ======================================

const createAddressSnapshot = (address) => ({
  addressLine: address.addressLine,
  landmark: address.landmark || "",
  city: address.city,
  state: address.state,
  pincode: address.pincode,
  location: {
    type: "Point",
    coordinates: [...address.location.coordinates],
  },
});

// ======================================
// HELPER: POPULATE BOOKING
// ======================================

const populateBooking = (query) => {
  return query
    .populate({
      path: "mechanic",
      select: "shopName services experience rating user",
      populate: {
        path: "user",
        select: "name email phone profilePhoto",
      },
    })
    .populate({
      path: "user",
      select: "name email phone profilePhoto",
    });
};

// ======================================
// HELPER: ATTACH REVIEWS TO BOOKINGS
// ======================================

const attachBookingReviews = async (bookings) => {
  if (!bookings.length) {
    return [];
  }

  const bookingIds = bookings.map((booking) => booking._id);

  const reviews = await ReviewModel.find({
    booking: { $in: bookingIds },
  })
    .populate("user", "name profilePhoto")
    .sort({ createdAt: -1 })
    .lean();

  const reviewMap = new Map(
    reviews.map((review) => [review.booking.toString(), review]),
  );

  return bookings.map((booking) => {
    const bookingObject = booking.toObject ? booking.toObject() : booking;

    return {
      ...bookingObject,
      review: reviewMap.get(booking._id.toString()) || null,
    };
  });
};

// ======================================
// HELPER: EMAIL DESIGN
// ======================================

const emailTemplate = ({ title, subtitle, content }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FixNear</title>
  </head>

  <body style="
    margin:0;
    padding:0;
    background-color:#f4f6fb;
    font-family:Arial,Helvetica,sans-serif;
    color:#1f2937;
  ">

    <table width="100%" cellpadding="0" cellspacing="0"
      style="background-color:#f4f6fb;padding:35px 12px;">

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
              <td style="
                background:#2563eb;
                padding:28px 25px;
                text-align:center;
              ">

                <h1 style="
                  margin:0;
                  color:#ffffff;
                  font-size:29px;
                  letter-spacing:1px;
                ">
                  FixNear
                </h1>

                <p style="
                  color:#dbeafe;
                  margin:8px 0 0;
                  font-size:13px;
                ">
                  Reliable Repair Services Near You
                </p>

              </td>
            </tr>

            <tr>
              <td style="padding:30px 25px;">

                <h2 style="
                  margin:0 0 10px;
                  color:#111827;
                  font-size:23px;
                ">
                  ${title}
                </h2>

                <p style="
                  margin:0 0 25px;
                  color:#6b7280;
                  font-size:14px;
                  line-height:1.6;
                ">
                  ${subtitle}
                </p>

                ${content}

              </td>
            </tr>

            <tr>
              <td style="
                background:#f9fafb;
                padding:22px;
                text-align:center;
                border-top:1px solid #e5e7eb;
              ">

                <p style="
                  margin:0 0 7px;
                  font-size:14px;
                  font-weight:bold;
                  color:#2563eb;
                ">
                  FixNear
                </p>

                <p style="
                  margin:0;
                  font-size:12px;
                  color:#9ca3af;
                  line-height:1.6;
                ">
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
};

// ======================================
// HELPER: DETAIL ROW
// ======================================

const emailRow = (label, value) => {
  return `
    <tr>
      <td style="
        padding:11px 12px;
        border-bottom:1px solid #e5e7eb;
        color:#6b7280;
        font-size:13px;
        width:40%;
        vertical-align:top;
      ">
        ${label}
      </td>

      <td style="
        padding:11px 12px;
        border-bottom:1px solid #e5e7eb;
        color:#111827;
        font-size:13px;
        font-weight:bold;
        vertical-align:top;
      ">
        ${value}
      </td>
    </tr>
  `;
};

// ======================================
// HELPER: ADDRESS HTML
// ======================================

const addressHTML = (address) => {
  if (!address) return "Address not available";

  return `
    ${escapeHTML(address.addressLine)}
    ${address.landmark ? `<br/>Near ${escapeHTML(address.landmark)}` : ""}
    <br/>
    ${escapeHTML(address.city)}, ${escapeHTML(address.state)}
    <br/>
    PIN: ${escapeHTML(address.pincode)}
  `;
};

// ======================================
// HELPER: SEND USER BOOKING EMAIL
// ======================================

const sendUserBookingEmail = async (booking) => {
  const user = booking.user;
  const mechanic = booking.mechanic;
  const mechanicUser = mechanic?.user;

  if (!user?.email) {
    throw new Error("User email address not found");
  }

  const content = `
    <div style="
      background:#ecfdf5;
      border:1px solid #a7f3d0;
      border-radius:10px;
      padding:16px;
      margin-bottom:22px;
    ">
      <p style="
        margin:0;
        color:#047857;
        font-size:15px;
        font-weight:bold;
      ">
        ✓ Booking request submitted successfully!
      </p>

      <p style="
        margin:7px 0 0;
        color:#065f46;
        font-size:13px;
        line-height:1.5;
      ">
        Your booking request has been sent to the mechanic.
        You will receive an update when the mechanic responds.
      </p>
    </div>

    <h3 style="font-size:16px;color:#111827;margin-bottom:12px;">
      Booking Details
    </h3>

    <table width="100%" cellpadding="0" cellspacing="0"
      style="
        border:1px solid #e5e7eb;
        border-radius:8px;
        border-collapse:collapse;
        margin-bottom:23px;
      ">

      ${emailRow("Booking ID", escapeHTML(booking._id))}
      ${emailRow("Service", escapeHTML(booking.service))}
      ${emailRow("Problem", escapeHTML(booking.description))}
      ${emailRow("Your Price Offer", formatPrice(booking.userOffer))}
      ${emailRow("Status", "Pending")}
      ${emailRow("Booking Date", formatDate(booking.createdAt))}

    </table>

    <h3 style="font-size:16px;color:#111827;margin-bottom:12px;">
      Mechanic Details
    </h3>

    <table width="100%" cellpadding="0" cellspacing="0"
      style="
        border:1px solid #e5e7eb;
        border-radius:8px;
        border-collapse:collapse;
        margin-bottom:23px;
      ">

      ${emailRow("Shop Name", escapeHTML(mechanic?.shopName || "N/A"))}
      ${emailRow("Mechanic Name", escapeHTML(mechanicUser?.name || "N/A"))}
      ${emailRow("Contact", escapeHTML(mechanicUser?.phone || "N/A"))}
      ${emailRow("Email", escapeHTML(mechanicUser?.email || "N/A"))}

    </table>

    <div style="
      background:#eff6ff;
      border-radius:9px;
      padding:15px;
      margin-bottom:20px;
    ">
      <p style="
        margin:0 0 6px;
        font-size:13px;
        font-weight:bold;
        color:#1d4ed8;
      ">
        What happens next?
      </p>

      <p style="
        margin:0;
        color:#1e40af;
        font-size:13px;
        line-height:1.6;
      ">
        The mechanic will review your request and may accept or reject it.
        If accepted, the mechanic will send a price quote.
        You can then review and accept the quoted price.
      </p>
    </div>

    <p style="
      font-size:13px;
      color:#6b7280;
      line-height:1.6;
    ">
      Thank you for choosing FixNear!
    </p>
  `;

  await sendEmail({
    to: user.email,
    subject: "FixNear - Your Booking Request is Confirmed",
    html: emailTemplate({
      title: `Hello ${escapeHTML(user.name || "Customer")}!`,
      subtitle:
        "Thank you for choosing FixNear. Here is your booking confirmation.",
      content,
    }),
  });
};

// ======================================
// HELPER: SEND MECHANIC BOOKING EMAIL
// ======================================

const sendMechanicBookingEmail = async (booking) => {
  const user = booking.user;
  const mechanicUser = booking.mechanic?.user;

  if (!mechanicUser?.email) {
    throw new Error("Mechanic email address not found");
  }

  const content = `
    <div style="
      background:#eff6ff;
      border:1px solid #bfdbfe;
      border-radius:10px;
      padding:16px;
      margin-bottom:22px;
    ">
      <p style="
        margin:0;
        color:#1d4ed8;
        font-size:15px;
        font-weight:bold;
      ">
        New service booking received!
      </p>

      <p style="
        margin:7px 0 0;
        color:#1e40af;
        font-size:13px;
        line-height:1.5;
      ">
        A customer has requested your repair service.
        Please review the details in your FixNear dashboard.
      </p>
    </div>

    <h3 style="font-size:16px;color:#111827;margin-bottom:12px;">
      Booking Details
    </h3>

    <table width="100%" cellpadding="0" cellspacing="0"
      style="
        border:1px solid #e5e7eb;
        border-radius:8px;
        border-collapse:collapse;
        margin-bottom:23px;
      ">

      ${emailRow("Booking ID", escapeHTML(booking._id))}
      ${emailRow("Service", escapeHTML(booking.service))}
      ${emailRow("Problem", escapeHTML(booking.description))}
      ${emailRow("Customer Offer", formatPrice(booking.userOffer))}
      ${emailRow("Status", "Pending")}
      ${emailRow("Booking Date", formatDate(booking.createdAt))}

    </table>

    <h3 style="font-size:16px;color:#111827;margin-bottom:12px;">
      Customer Details
    </h3>

    <table width="100%" cellpadding="0" cellspacing="0"
      style="
        border:1px solid #e5e7eb;
        border-radius:8px;
        border-collapse:collapse;
        margin-bottom:23px;
      ">

      ${emailRow("Customer Name", escapeHTML(user?.name || "N/A"))}
      ${emailRow("Phone", escapeHTML(user?.phone || "N/A"))}
      ${emailRow("Email", escapeHTML(user?.email || "N/A"))}

    </table>

    <h3 style="font-size:16px;color:#111827;margin-bottom:12px;">
      Service Location
    </h3>

    <div style="
      background:#f9fafb;
      border:1px solid #e5e7eb;
      border-radius:9px;
      padding:16px;
      font-size:13px;
      line-height:1.8;
      color:#374151;
      margin-bottom:23px;
    ">
      ${addressHTML(booking.userAddress)}
    </div>

    <div style="
      background:#fffbeb;
      border:1px solid #fde68a;
      border-radius:9px;
      padding:15px;
    ">
      <p style="
        margin:0 0 6px;
        color:#92400e;
        font-size:13px;
        font-weight:bold;
      ">
        Action Required
      </p>

      <p style="
        margin:0;
        color:#78350f;
        font-size:13px;
        line-height:1.6;
      ">
        Review the customer's problem and offered price.
        You can accept the booking with your price quote or reject the request
        from your FixNear dashboard.
      </p>
    </div>
  `;

  await sendEmail({
    to: mechanicUser.email,
    subject: "FixNear - New Service Booking Received",
    html: emailTemplate({
      title: `Hello ${escapeHTML(mechanicUser.name || "Mechanic")}!`,
      subtitle: "You have received a new service request on FixNear.",
      content,
    }),
  });
};

// ======================================
// 1. CREATE BOOKING
// ======================================

export const createBooking = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const userId = req.id;

    const { mechanicId, service, description, userOffer, userAddress } =
      req.body;

    // VALIDATION

    if (
      !mechanicId ||
      !service?.trim() ||
      !description?.trim() ||
      userOffer === undefined ||
      userOffer === null ||
      userOffer === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required booking details",
      });
    }

    if (!isValidId(mechanicId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mechanic ID",
      });
    }

    const offer = Number(userOffer);

    if (!Number.isFinite(offer) || offer < 1) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid price offer",
      });
    }

    if (description.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Description cannot exceed 1000 characters",
      });
    }

    // ADDRESS VALIDATION

    if (
      !userAddress ||
      !userAddress.addressLine?.trim() ||
      !userAddress.city?.trim() ||
      !userAddress.state?.trim() ||
      !userAddress.pincode?.trim() ||
      !Array.isArray(userAddress.location?.coordinates)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete address details",
      });
    }

    const coordinates = userAddress.location.coordinates;
    const [longitude, latitude] = coordinates;

    if (
      coordinates.length !== 2 ||
      !Number.isFinite(longitude) ||
      !Number.isFinite(latitude) ||
      longitude < -180 ||
      longitude > 180 ||
      latitude < -90 ||
      latitude > 90
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid location coordinates",
      });
    }

    if (
      !["Home", "Office", "Other"].includes(userAddress.addressType || "Home")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid address type",
      });
    }

    let createdBookingId;
    let createdChatId;

    // DATABASE TRANSACTION

    await session.withTransaction(async () => {
      const user = await UserModel.findById(userId).session(session);

      if (!user) {
        throw new Error("USER_NOT_FOUND");
      }

      const mechanic =
        await MechanicModel.findById(mechanicId).session(session);

      if (!mechanic) {
        throw new Error("MECHANIC_NOT_FOUND");
      }

      if (!mechanic.isApproved) {
        throw new Error("MECHANIC_NOT_APPROVED");
      }

      if (!mechanic.user) {
        throw new Error("MECHANIC_USER_NOT_FOUND");
      }

      const mechanicAddress = await AddressModel.findOne({
        mechanic: mechanic._id,
      }).session(session);

      if (!mechanicAddress) {
        throw new Error("MECHANIC_ADDRESS_NOT_FOUND");
      }

      const [selectedUserAddress] = await UserAddressModel.create(
        [
          {
            user: userId,
            addressType: userAddress.addressType || "Home",
            addressLine: userAddress.addressLine.trim(),
            landmark: userAddress.landmark?.trim() || "",
            city: userAddress.city.trim(),
            state: userAddress.state.trim(),
            pincode: userAddress.pincode.trim(),
            location: {
              type: "Point",
              coordinates: [longitude, latitude],
            },
            isDefault: false,
          },
        ],
        { session },
      );

      const [booking] = await BookingModel.create(
        [
          {
            user: userId,
            mechanic: mechanic._id,
            userAddressId: selectedUserAddress._id,
            userAddress: createAddressSnapshot(selectedUserAddress),
            mechanicAddress: createAddressSnapshot(mechanicAddress),
            service: service.trim(),
            description: description.trim(),
            userOffer: offer,
            status: "pending",
          },
        ],
        { session },
      );

      createdBookingId = booking._id;

      const [chat] = await ChatModel.create(
        [
          {
            booking: booking._id,
            participants: [userId, mechanic.user],
          },
        ],
        { session },
      );

      createdChatId = chat._id;
    });

    // FETCH POPULATED BOOKING

    const populatedBooking = await populateBooking(
      BookingModel.findById(createdBookingId),
    );

    if (!populatedBooking) {
      return res.status(500).json({
        success: false,
        message: "Booking created but details could not be fetched",
      });
    }

    // SEND SUCCESS RESPONSE FIRST

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: populatedBooking,
      chatId: createdChatId,
      emailStatus: {
        userEmailSent: null,
        mechanicEmailSent: null,
      },
    });

    // EMAIL PROCESSING (NON-BLOCKING)

    Promise.allSettled([
      sendUserBookingEmail(populatedBooking),
      sendMechanicBookingEmail(populatedBooking),
    ])
      .then((emailResults) => {
        emailResults.forEach((result, index) => {
          if (result.status === "rejected") {
            console.error(
              index === 0
                ? "User Booking Email Error:"
                : "Mechanic Booking Email Error:",
              result.reason,
            );
          }
        });
      })
      .catch((error) => {
        console.error("Booking Email Processing Error:", error);
      });
  } catch (error) {
    console.error("Create Booking Error:", error);

    const errors = {
      USER_NOT_FOUND: [404, "User not found"],
      MECHANIC_NOT_FOUND: [404, "Mechanic not found"],
      MECHANIC_NOT_APPROVED: [400, "This mechanic is not approved yet"],
      MECHANIC_ADDRESS_NOT_FOUND: [404, "Mechanic address not found"],
      MECHANIC_USER_NOT_FOUND: [400, "Mechanic user account not found"],
    };

    if (errors[error.message]) {
      const [status, message] = errors[error.message];

      return res.status(status).json({
        success: false,
        message,
      });
    }

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Failed to create booking",
      });
    }
  } finally {
    await session.endSession();
  }
};

// ======================================
// 2. GET USER BOOKING HISTORY WITH REVIEWS
// ======================================

export const getMyBookings = async (req, res) => {
  try {
    const userId = req.id;

    const bookings = await populateBooking(
      BookingModel.find({
        user: userId,
      }).sort({
        createdAt: -1,
      }),
    );

    const bookingsWithReviews = await attachBookingReviews(bookings);

    return res.status(200).json({
      success: true,
      totalBookings: bookingsWithReviews.length,
      bookings: bookingsWithReviews,
    });
  } catch (error) {
    console.error("Get My Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch booking history",
    });
  }
};

// ======================================
// 3. GET PARTICULAR BOOKING DETAILS WITH REVIEW
// ======================================

export const getBookingDetails = async (req, res) => {
  try {
    const userId = req.id;
    const { bookingId } = req.params;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await populateBooking(
      BookingModel.findOne({
        _id: bookingId,
        user: userId,
      }),
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    const bookingsWithReviews = await attachBookingReviews([booking]);

    return res.status(200).json({
      success: true,
      booking: bookingsWithReviews[0],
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
// 4. CANCEL BOOKING
// ======================================

export const cancelBooking = async (req, res) => {
  try {
    const userId = req.id;
    const { bookingId } = req.params;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await BookingModel.findOne({
      _id: bookingId,
      user: userId,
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
        message: "Only pending bookings can be cancelled",
      });
    }

    booking.status = "cancelled";

    // Automatically delete after 24 hours
    booking.deleteAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    console.error("Cancel Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to cancel booking",
    });
  }
};

// ======================================
// 5. ACCEPT MECHANIC'S PRICE
// ======================================

export const acceptMechanicPrice = async (req, res) => {
  try {
    const userId = req.id;
    const { bookingId } = req.params;

    if (!isValidId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await BookingModel.findOne({
      _id: bookingId,
      user: userId,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.status !== "accepted") {
      return res.status(400).json({
        success: false,
        message: "Mechanic must accept the booking first",
      });
    }

    if (booking.mechanicPrice === null || booking.mechanicPrice === undefined) {
      return res.status(400).json({
        success: false,
        message: "Mechanic has not provided a price yet",
      });
    }

    if (booking.finalPrice !== null) {
      return res.status(400).json({
        success: false,
        message: "Final price has already been confirmed",
      });
    }

    booking.finalPrice = booking.mechanicPrice;

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Mechanic's price accepted successfully",
      booking,
    });
  } catch (error) {
    console.error("Accept Mechanic Price Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to accept mechanic's price",
    });
  }
};
