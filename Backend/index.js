import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import { Server } from "socket.io";

import { initializeSocket } from "./configs/socket.js";
import ConnecDb from "./configs/db.js";
import { cleanupOldMessages } from "./Chat/Controller/cleanupOldMessages.js";
import UserRouter from "./User/Router/userRoute.js";
import mechanicManagementRoute from "./Admins/Route/MechanicManagementRoute.js";
import MechanicRouter from "./Mechanic/Route/MechanicRoute.js";
import UserBookingRoutes from "./Booking/Route/UserBookingRoute.js";
import mechanicBookingRoute from "./Booking/Route/MechanicBookingRoute.js";
import ChatRouter from "./Chat/Route/ChatRoute.js";
import mechanicDashboardRoute from "./Mechanic/Route/DashBoard/MechanicDashboardRoutes.js";
import ReviewRoutes from "./Mechanic/Route/ReviewRoutes.js";
import AdminRouter from "./Admins/Route/AdminDashBoardRoute.js";
import AIRouter from "./Ai/AiRoute.js";

// ======================================
// EXPRESS APP
// ======================================

const app = express();

// ======================================
// HTTP SERVER
// ======================================

const server = createServer(app);

// ======================================
// SOCKET.IO SETUP
// ======================================

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// Initialize Socket.IO authentication and events
initializeSocket(io);

// ======================================
// MIDDLEWARES
// ======================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// ======================================
// API ROUTES
// ======================================
const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
  res.send("FixNear Server is Running");
});

app.use("/", AIRouter);
app.use("/", UserRouter);
app.use("/admin", mechanicManagementRoute);
app.use("/", MechanicRouter);
app.use("/", UserBookingRoutes);
app.use("/", mechanicBookingRoute);
app.use("/", ChatRouter);
app.use("/", ReviewRoutes);
app.use("/api", AdminRouter);
app.use("/", mechanicDashboardRoute);

// ======================================
// DEFAULT ROUTE
// ======================================

// ======================================
// PORT
// ======================================


// ======================================
// DATABASE + SERVER
// ======================================

ConnecDb()
  .then(async () => {
    // Run cleanup once when server starts
    await cleanupOldMessages();

    // Run cleanup every 1 hour
    setInterval(
      () => {
        cleanupOldMessages();
      },
      60 * 60 * 1000,
    );

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database Connection Error:", error);
  });
