
import express from "express";

import {
  createMechanic,
  getAllMechanics,
  getMechanicById,
  updateMechanic,
  deleteMechanic,
  approveMechanic,
  rejectMechanic,
  blockMechanic,
  unblockMechanic,
  updateMechanicAvailability,
  getMechanicStats,
} from "../Controller/MechanicManagementController.js";

import { isAuthorized } from "../../middleware/isAuthorized.js";
import isAdmin from "../../middleware/isAdmin.js";

const mechanicManagementRoute = express.Router();

// Admin Authentication
mechanicManagementRoute.use(isAuthorized, isAdmin);

// Create Mechanic
mechanicManagementRoute.post("/mechanic/create", createMechanic);

// Get All Mechanics
mechanicManagementRoute.get("/mechanic/all", getAllMechanics);

// Get Mechanic Stats
mechanicManagementRoute.get("/mechanic/stats", getMechanicStats);

// Get Single Mechanic
mechanicManagementRoute.get("/mechanic/:id", getMechanicById);

// Update Mechanic
mechanicManagementRoute.put("/mechanic/update/:id", updateMechanic);

// Delete Mechanic
mechanicManagementRoute.delete("/mechanic/delete/:id", deleteMechanic);

// Approve Mechanic
mechanicManagementRoute.patch("/mechanic/approve/:id", approveMechanic);

// Reject Mechanic
mechanicManagementRoute.patch("/mechanic/reject/:id", rejectMechanic);

// Block Mechanic
mechanicManagementRoute.patch("/mechanic/block/:id", blockMechanic);

// Unblock Mechanic
mechanicManagementRoute.patch("/mechanic/unblock/:id", unblockMechanic);

// Update Mechanic Availability
mechanicManagementRoute.patch("/mechanic/availability/:id", updateMechanicAvailability);

export default mechanicManagementRoute;
