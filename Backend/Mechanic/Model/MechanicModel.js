import mongoose from "mongoose";

const MechanicSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    shopName: {
      type: String,
      required: true,
      trim: true,
    },

    bio: {
      type: String,
      default: "",
      trim: true,
    },

    services: {
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      required: true,
      validate: {
        validator: (services) => services.length > 0,
        message: "At least one service is required",
      },
    },

    experience: {
      type: Number,
      required: true,
      min: 0,
    },

    skills: {
      type: [String],
      default: [],
    },

    serviceCharges: {
      type: Number,
      default: 0,
      min: 0,
    },

    isAvailable: {
      type: Boolean,
      default: false,
    },

    isApproved: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },

    completedRepairs: {
      type: Number,
      default: 0,
    },
    profileViews: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true },
);

const MechanicModel = mongoose.model("Mechanic", MechanicSchema);

export default MechanicModel;
