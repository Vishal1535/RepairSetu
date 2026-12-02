import mongoose from "mongoose";

// ADDRESS SNAPSHOT
const BookingAddressSchema = new mongoose.Schema(
  {
    addressLine: {
      type: String,
      required: true,
      trim: true,
    },

    landmark: {
      type: String,
      default: "",
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    pincode: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },

      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: (value) =>
            Array.isArray(value) &&
            value.length === 2 &&
            value.every(Number.isFinite) &&
            value[0] >= -180 &&
            value[0] <= 180 &&
            value[1] >= -90 &&
            value[1] <= 90,
          message: "Valid longitude and latitude are required",
        },
      },
    },
  },
  { _id: false },
);

// MAIN BOOKING
const BookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    mechanic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mechanic",
      required: true,
      index: true,
    },

    userAddressId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserAddress",
      required: true,
    },

    userAddress: {
      type: BookingAddressSchema,
      required: true,
    },

    mechanicAddress: {
      type: BookingAddressSchema,
      required: true,
    },

    service: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    userOffer: {
      type: Number,
      required: true,
      min: 1,
    },

    mechanicPrice: {
      type: Number,
      default: null,
      min: 1,
    },

    finalPrice: {
      type: Number,
      default: null,
      min: 1,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "rejected",
        "cancelled",
        "in-progress",
        "completed",
      ],
      default: "pending",
      index: true,
    },

    // Automatically delete cancelled/rejected bookings
    deleteAt: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  { timestamps: true },
);

// Existing Indexes
BookingSchema.index({
  mechanic: 1,
  status: 1,
  createdAt: -1,
});

BookingSchema.index({
  user: 1,
  createdAt: -1,
});

// TTL Index: Delete document when deleteAt date expires
BookingSchema.index({ deleteAt: 1 }, { expireAfterSeconds: 0 });

const BookingModel = mongoose.model("Booking", BookingSchema);

export default BookingModel;
