
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import UserModel from "../../User/Model/user.js";
import AddressModel from "../../Mechanic/Model/AddressModel.js";
import MechanicModel from "../../Mechanic/Model/MechanicModel.js";

// Helper: validate MongoDB ID
const isValidId = (id) => mongoose.isValidObjectId(id);

// Helper: mechanic + user find
const findMechanic = async (id) => {
  return MechanicModel.findById(id).populate(
    "user",
    "-password -otp -otpExpires"
  );
};

// CREATE MECHANIC
export const createMechanic = async (req, res) => {
  let createdUser;
  let createdMechanic;

  try {
    const {
      name,
      email,
      password,
      phone,
      shopName,
      bio,
      services,
      experience,
      skills,
      serviceCharges,
      addressLine,
      landmark,
      city,
      state,
      pincode,
      coordinates,
    } = req.body;

    if (
      !name || !email || !password || !phone ||
      !shopName || !addressLine || !city ||
      !state || !pincode || !coordinates ||
      !services || !services.length ||
      experience === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields are necessary",
      });
    }

    if (
      !Array.isArray(coordinates) ||
      coordinates.length !== 2 ||
      !coordinates.every(Number.isFinite) ||
      coordinates[0] < -180 ||
      coordinates[0] > 180 ||
      coordinates[1] < -90 ||
      coordinates[1] > 90
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid coordinates",
      });
    }

    const existingUser = await UserModel.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // 1. Create User
    createdUser = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "mechanic",
      isVerified: true,
      isActive: true,
    });

    // 2. Create Mechanic Profile
    createdMechanic = await MechanicModel.create({
      user: createdUser._id,
      shopName,
      bio,
      services,
      experience,
      skills,
      serviceCharges,
      isAvailable: true,
      isApproved: true,
    });

    // 3. Create Shop Address
    const address = await AddressModel.create({
      mechanic: createdMechanic._id,
      addressLine,
      landmark,
      city,
      state,
      pincode,
      location: {
        type: "Point",
        coordinates,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Mechanic created successfully",
      mechanic: await findMechanic(createdMechanic._id),
      address,
    });
  } catch (error) {
    // Rollback created documents if any operation fails
    if (createdMechanic) {
      await AddressModel.deleteOne({
        mechanic: createdMechanic._id,
      });
      await MechanicModel.deleteOne({
        _id: createdMechanic._id,
      });
    }

    if (createdUser) {
      await UserModel.deleteOne({
        _id: createdUser._id,
      });
    }

    console.error("Create Mechanic Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create mechanic",
    });
  }
};

// GET ALL MECHANICS + SEARCH + FILTER
export const getAllMechanics = async (req, res) => {
  try {
    const { search, status, approved, service } = req.query;

    const filter = {};

    if (approved === "true") filter.isApproved = true;
    if (approved === "false") filter.isApproved = false;

    if (service) {
      filter.services = {
        $in: [service],
      };
    }

    if (search) {
      const users = await UserModel.find({
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { phone: { $regex: search, $options: "i" } },
        ],
        role: "mechanic",
      }).select("_id");

      const userIds = users.map((user) => user._id);

      filter.$or = [
        { shopName: { $regex: search, $options: "i" } },
        { services: { $regex: search, $options: "i" } },
        { user: { $in: userIds } },
      ];
    }

    let mechanics = await MechanicModel.find(filter)
      .populate("user", "-password -otp -otpExpires")
      .sort({ createdAt: -1 })
      .lean();

    const mechanicIds = mechanics.map((m) => m._id);

    const addresses = await AddressModel.find({
      mechanic: { $in: mechanicIds },
    }).lean();

    const addressMap = new Map(
      addresses.map((address) => [
        address.mechanic.toString(),
        address,
      ])
    );

    mechanics = mechanics.map((mechanic) => ({
      ...mechanic,
      address: addressMap.get(mechanic._id.toString()) || null,
    }));

    // Active/blocked filter belongs to UserModel
    if (status === "blocked") {
      mechanics = mechanics.filter(
        (m) => m.user?.isActive === false
      );
    }

    if (status === "active") {
      mechanics = mechanics.filter(
        (m) => m.user?.isActive === true
      );
    }

    return res.status(200).json({
      success: true,
      total: mechanics.length,
      mechanics,
    });
  } catch (error) {
    console.error("Get Mechanics Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch mechanics",
    });
  }
};

// GET SINGLE MECHANIC
export const getMechanicById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mechanic ID",
      });
    }

    const mechanic = await findMechanic(id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    const address = await AddressModel.findOne({
      mechanic: mechanic._id,
    });

    return res.status(200).json({
      success: true,
      mechanic,
      address,
    });
  } catch (error) {
    console.error("Get Mechanic Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch mechanic",
    });
  }
};

// UPDATE MECHANIC
export const updateMechanic = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mechanic ID",
      });
    }

    const mechanic = await MechanicModel.findById(id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    const user = await UserModel.findById(mechanic.user);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Mechanic user not found",
      });
    }

    const {
      name,
      email,
      phone,
      shopName,
      bio,
      services,
      experience,
      skills,
      serviceCharges,
      addressLine,
      landmark,
      city,
      state,
      pincode,
      coordinates,
    } = req.body;

    // Update User fields
    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;

    if (email !== undefined) {
      const normalizedEmail = email.toLowerCase().trim();

      const existingEmail = await UserModel.findOne({
        email: normalizedEmail,
        _id: { $ne: user._id },
      });

      if (existingEmail) {
        return res.status(409).json({
          success: false,
          message: "Email already exists",
        });
      }

      user.email = normalizedEmail;
    }

    await user.save();

    // Update Mechanic fields
    if (shopName !== undefined) mechanic.shopName = shopName;
    if (bio !== undefined) mechanic.bio = bio;
    if (services !== undefined) mechanic.services = services;
    if (experience !== undefined) mechanic.experience = experience;
    if (skills !== undefined) mechanic.skills = skills;
    if (serviceCharges !== undefined) {
      mechanic.serviceCharges = serviceCharges;
    }

    await mechanic.save();

    // Update Address fields
    const addressData = {};

    if (addressLine !== undefined) addressData.addressLine = addressLine;
    if (landmark !== undefined) addressData.landmark = landmark;
    if (city !== undefined) addressData.city = city;
    if (state !== undefined) addressData.state = state;
    if (pincode !== undefined) addressData.pincode = pincode;

    if (coordinates !== undefined) {
      if (
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(Number.isFinite) ||
        coordinates[0] < -180 ||
        coordinates[0] > 180 ||
        coordinates[1] < -90 ||
        coordinates[1] > 90
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid coordinates",
        });
      }

      addressData.location = {
        type: "Point",
        coordinates,
      };
    }

    const address = await AddressModel.findOneAndUpdate(
      { mechanic: mechanic._id },
      { $set: addressData },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Mechanic updated successfully",
      mechanic: await findMechanic(mechanic._id),
      address,
    });
  } catch (error) {
    console.error("Update Mechanic Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update mechanic",
    });
  }
};

// DELETE MECHANIC
export const deleteMechanic = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mechanic ID",
      });
    }

    const mechanic = await MechanicModel.findById(id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    await AddressModel.deleteOne({
      mechanic: mechanic._id,
    });

    await MechanicModel.deleteOne({
      _id: mechanic._id,
    });

    await UserModel.deleteOne({
      _id: mechanic.user,
    });

    return res.status(200).json({
      success: true,
      message: "Mechanic deleted successfully",
    });
  } catch (error) {
    console.error("Delete Mechanic Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete mechanic",
    });
  }
};

// APPROVE MECHANIC
export const approveMechanic = async (req, res) => {
  try {
    const mechanic = await MechanicModel.findByIdAndUpdate(
      req.params.id,
      { $set: { isApproved: true } },
      { new: true, runValidators: true }
    );

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Mechanic approved successfully",
      mechanic,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to approve mechanic",
    });
  }
};

// REJECT / REVOKE APPROVAL
export const rejectMechanic = async (req, res) => {
  try {
    const mechanic = await MechanicModel.findByIdAndUpdate(
      req.params.id,
      { $set: { isApproved: false, isAvailable: false } },
      { new: true }
    );

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Mechanic approval revoked",
      mechanic,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to reject mechanic",
    });
  }
};

// BLOCK MECHANIC
export const blockMechanic = async (req, res) => {
  try {
    const mechanic = await MechanicModel.findById(req.params.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    await UserModel.findByIdAndUpdate(mechanic.user, {
      $set: { isActive: false },
    });

    mechanic.isAvailable = false;
    await mechanic.save();

    return res.status(200).json({
      success: true,
      message: "Mechanic blocked successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to block mechanic",
    });
  }
};

// UNBLOCK MECHANIC
export const unblockMechanic = async (req, res) => {
  try {
    const mechanic = await MechanicModel.findById(req.params.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    await UserModel.findByIdAndUpdate(mechanic.user, {
      $set: { isActive: true },
    });

    return res.status(200).json({
      success: true,
      message: "Mechanic unblocked successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to unblock mechanic",
    });
  }
};

// MECHANIC AVAILABILITY
export const updateMechanicAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body;

    if (typeof isAvailable !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isAvailable must be true or false",
      });
    }

    const mechanic = await MechanicModel.findById(req.params.id);

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    const user = await UserModel.findById(mechanic.user);

    if (!user || !user.isActive || !mechanic.isApproved) {
      return res.status(403).json({
        success: false,
        message: "Mechanic must be active and approved",
      });
    }

    mechanic.isAvailable = isAvailable;
    await mechanic.save();

    return res.status(200).json({
      success: true,
      message: "Availability updated",
      mechanic,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update availability",
    });
  }
};

// MECHANIC STATISTICS
export const getMechanicStats = async (req, res) => {
  try {
    const total = await MechanicModel.countDocuments();

    const approved = await MechanicModel.countDocuments({
      isApproved: true,
    });

    const pending = await MechanicModel.countDocuments({
      isApproved: false,
    });

    const blockedUsers = await UserModel.find({
      role: "mechanic",
      isActive: false,
    }).select("_id");

    const blockedUserIds = blockedUsers.map((u) => u._id);

    const blocked = await MechanicModel.countDocuments({
      user: { $in: blockedUserIds },
    });

    const activeUsers = await UserModel.find({
      role: "mechanic",
      isActive: true,
    }).select("_id");

    const activeUserIds = activeUsers.map((u) => u._id);

    const available = await MechanicModel.countDocuments({
      user: { $in: activeUserIds },
      isApproved: true,
      isAvailable: true,
    });

    return res.status(200).json({
      success: true,
      stats: {
        total,
        approved,
        pending,
        blocked,
        available,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch mechanic statistics",
    });
  }
};
