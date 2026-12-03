
import express from "express";

import isAdmin from "../../middleware/isAdmin.js";
import { isAuthorized } from "../../middleware/isAuthorized.js";

import {
  getAdminDashboard,
  getAllUsers,
  updateUserStatus,
  getAllMechanics,
  updateMechanicStatus,
  getAllBookings,
  getBookingDetails,
} from "../Controller/AdminDashBoardController.js";

const AdminRouter = express.Router();

// Authentication & Admin Authorization
AdminRouter.use(isAuthorized);
AdminRouter.use(isAdmin);

// 1. Dashboard
AdminRouter.get("/admin/dashboard", getAdminDashboard);

// 2. Manage Users
AdminRouter.get("/admin/users", getAllUsers);
AdminRouter.patch("/admin/user-status/:id", updateUserStatus);

// 3. Manage Mechanics
AdminRouter.get("/admin/mechanics", getAllMechanics);
AdminRouter.patch("/admin/mechanic-status/:id", updateMechanicStatus);

// 4. Manage Bookings
AdminRouter.get("/admin/bookings", getAllBookings);
AdminRouter.get("/admin/booking/:id", getBookingDetails);

export default AdminRouter;
