import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./User/userSlice";
import mechanicManagementReducer from "./Admin/MechanicManagement/MechanicManagementSlice";
import mechanicReducer from "./Mechanic/MechanicSlice";
import UserBookingReducer from "./Booking/UserBooking/UserBookingSlice";
import mechanicBookingReducer from "./Booking/MechanicBooking/MechanicBookingSlice";
import chatReducer from "./Chat/ChatSlice";
import reviewReducer from "./Review/ReviewSlice";
import mechanicDashboardReducer from "./Mechanic/DashBoard/MechanicDashBoardSlice";
import AdminDashBoardReducer from "./Admin/Dashboard/AdminDashBoardSlice";
import AiReducer from "./Ai/AiSlice";
export const store = configureStore({
  reducer: {
    userReducer,
    mechanicManagementReducer,
    mechanicReducer,
    UserBookingReducer,
    mechanicBookingReducer,
    chatReducer,
    reviewReducer,
    mechanicDashboardReducer,
    AdminDashBoardReducer,
    AiReducer
  },
});
